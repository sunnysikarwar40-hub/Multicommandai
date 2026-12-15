import 'dotenv/config';
import express from 'express';
import { PrismaClient } from '@prisma/client';
const app = express();
app.use(express.json({limit:'16kb'}));
const prisma = new PrismaClient();
const userId = 'demo-user';
const companyIds = ['marketplus', 'pure-reach', 'metax'];
// No login exists yet. Never enable this sample API on an internet-facing deployment.
app.use('/api', (req,res,next) => {
  if (process.env.DEMO_API_ENABLED !== 'true' || !process.env.DATABASE_URL) return res.status(503).json({error:'Database demo API is not configured.'});
  next();
});
const handle = fn => (req,res,next) => Promise.resolve(fn(req,res)).catch(next);
const include = {company:true};
app.get('/api/tasks',handle(async(req,res)=>{
  const tasks=await prisma.task.findMany({where:{userId,companyId:{in:companyIds}},orderBy:{createdAt:'desc'},include});
  res.json(tasks);
}));
app.post('/api/tasks',handle(async(req,res)=>{
  const {title,companyId,priority}=req.body || {};
  if(typeof title!=='string'||!title.trim()||title.trim().length>300||!companyIds.includes(companyId)||!['LOW','MEDIUM','HIGH'].includes(priority)) return res.status(400).json({error:'Invalid task.'});
  const membership=await prisma.membership.findUnique({where:{userId_companyId:{userId,companyId}}});
  if(!membership) return res.status(403).json({error:'Membership required.'});
  const task=await prisma.task.create({data:{title:title.trim(),companyId,userId,priority,status:'PENDING',dueDate:new Date()},include});
  res.status(201).json(task);
}));
app.patch('/api/tasks/:id',handle(async(req,res)=>{
  const {status}=req.body||{};
  if(!['PENDING','COMPLETED'].includes(status))return res.status(400).json({error:'Invalid status.'});
  const task=await prisma.task.findFirst({where:{id:req.params.id,userId,companyId:{in:companyIds},company:{memberships:{some:{userId}}}}});
  if(!task)return res.status(404).json({error:'Task not found.'});
  const updated=await prisma.task.update({where:{id:task.id},data:{status},include});
  res.json(updated);
}));
app.use((err,req,res,next)=>{console.error('API error:',err.message);res.status(500).json({error:'Database request failed. Check server configuration.'})});
app.listen(3001,'127.0.0.1',()=>console.log('Development API listening on port 3001'));
