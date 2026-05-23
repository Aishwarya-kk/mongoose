const mongoose=require("mongoose")

main().then((res)=>{
    console.log("database is connected");
}).catch((err)=>{
    console.log(err);
})

async function main(){
    await mongoose.connect("mongodb://127.0.0.1/test");
}

const mySchema= new mongoose.Schema({
    name:String,
    email:String,
});

const Emp=mongoose.model("Emp",mySchema);

const emp1=new Emp({name:"aishu",email:"kaihs54@gmail.com"});
emp1.save().then((res)=>{
    console.log(res);
})
.catch((err)=>{
    console.log(err);
})