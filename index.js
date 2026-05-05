        const express=require('express');
        const nodemailer=require('nodemailer');
        const app= express();
        const mysql=require('mysql2');
        //SMTP CONFI
const transport=nodemailer.createTransport({

    host:"mail.privateemail.com",
    port:"465",
    secure:"true",
    auth:{
user:"support@knax250.com",
pass:"Mailknax250@250"
    }
});
transport.verify((error,success)=>{
if(error){
    console.error("SMTP UNABLE TO CONNECT",error);
}
else{
console.log("SMTP SERVER CONNECTED AND READY TO SEND MESSAGE");
}
});
 app.use(express.json());
        const db=mysql.createConnection({
            host:'localhost',
            user:'root',
            password:'',
            database:'rentalhouseshift1node'
        });
        db.connect((err)=>{
            if(err){
                console.log('DATABASE CONNECT FAILED',ERR);
            }
            else{
                console.log('DATABASE CONNECTED');
            }   

        });
        const port=3000;
        app.listen(port,()=>{console.log(`BACKEND SERVER RUN ON PORT ${port}`)
        });

//BACKEND ENDPOINT

                                app.post("/house",(req,res)=>{

                                    const{rent_price,location}=req.body;
                                    db.query("INSERT INTO house(rent_price,location) VALUES(?,?)",
                                [rent_price,location],
                                ()=>res.json({message:"HOUSE ADDED"}));
                                });

                                app.post("/tenant",(req,res)=>{

                                    const{name,email,house_id}=req.body;
                                    db.query("INSERT INTO tenant(name,email,house_id) VALUES(?,?,?)",
                                [name,email,house_id],
                                ()=>res.json({message:"TENANT ADDED"}));
                                });
app.post("/payments",async(req,res)=>{
const{tenant_id,amount}=req.body;
try{
    await db.promise().query(
        "INSERT INTO Payments(tenant_id,amount)VALUES(?,?)",
         [tenant_id,amount]
    );
    const[rows]=await db.promise().query(
        "SELECT name,email FROM tenant WHERE tenant_id=?",
        [tenant_id]
    );
    if(rows.length>0){
        const tenant=rows[0];
        const info=transporte.sendMail({
            from:"support@knax250.com",
            to:tenant.email,
            subject:"KNAX-250 RENT MANAGEMENT SYSTEM | PAYMENT RECEIVED",
            text:`DEAR ${tenant.name},<br> YOU HAVE SUCCESSFULL PAID ${amount} FRW FOR YOUR RENT`
        });
        console.log("EMAIL SENT:",{
            tenant:tenant.name,
            amount,messageid:info.messageid
        });
    }
    res.json({message:"PAYMENT RECEIVED AND EMAIL SENT" });
}
catch(error){
    console.log("ERROR:",error);
    res.json({message:"HAVUTSE IKIBAZO"})
}

});



 app.post("/payment",(req,res)=>{

 const{tenant_id,amount}=req.body;
                db.query("INSERT INTO payments(tenant_id,amount) VALUES(?,?)",
            [tenant_id,amount],
            ()=>{
            db.query(
            "SELECT name,email FROM tenants where tenant_id=?",
            [tenant_id],
            (err,result)=>{
            if(result.length>0){
            const tenant=result[0];
            WebTransportError.sendMail({
            from:"support@knax250.com",
            to:tenant.email,
            subject:"PAYMENT RECEIVED",
            text:`Hello ${tenant.name}, WE HAVE RECEIVED ${amount} FRW
            PAYMENT OF YOUR RENT`
            });
            }
            
            }
            )
            res.json({message:"PAYMENT RECEIVED AND EMAIL SENT"})
            });
            });

        app.put("/house/:id",(req,res)=>{
        const{id}=req.params   ;
        console.log(`${id}`);
            const{rent_price,location}=req.body;
            db.query(" UPDATE house SET rent_price= ? , location = ? where house_id = ?",
        [rent_price,location,id],
        ()=>res.json({message:"HOUSE UPDATED"}));
        });


                app.get("/house/me/:id",(req,res)=>{

                const{id}=req.params;
                db.query(" SELECT* house house_id=?",
                
                  (err,result)=>res.json(result)
                    );

                });
                app.get("/tenants/:id",(req,res)=>{
                    const{id}=req.params
                    db.query("SELECT * FROM tenant",
                        (err,result)=>res.json(result)
                    );
                })