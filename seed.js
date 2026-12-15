import 'dotenv/config';
import {PrismaClient} from '@prisma/client';
const p=new PrismaClient();
const companies=[['marketplus','MarketPlusAI'],['pure-reach','Pure Reach Connect'],['metax','MetaX']];
try {
 await p.user.upsert({where:{id:'demo-user'},update:{},create:{id:'demo-user',name:'Sunny Sikarwar',email:'sunny@example.invalid'}});
 for(const [id,name] of companies){
  await p.company.upsert({where:{id},update:{},create:{id,name}});
  await p.membership.upsert({where:{userId_companyId:{userId:'demo-user',companyId:id}},update:{},create:{userId:'demo-user',companyId:id,role:'OWNER'}});
 }
 const samples=[
 ['sample-1','Finalize campaign performance report','pure-reach','HIGH','IN_PROGRESS'],
 ['sample-2','Review AI model evaluation metrics','marketplus','HIGH','PENDING'],
 ['sample-3','Prepare client presentation','pure-reach','MEDIUM','IN_PROGRESS'],
 ['sample-4','Update product landing page','metax','MEDIUM','PENDING'],
 ['sample-5','Review weekly project milestones','marketplus','LOW','COMPLETED']];
 for(const [id,title,companyId,priority,status] of samples) await p.task.upsert({where:{id},update:{},create:{id,title,companyId,userId:'demo-user',priority,status}});
 console.log('Demo user, companies and sample tasks seeded.');
} finally { await p.$disconnect() }
