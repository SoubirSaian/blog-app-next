import connectMongoDB from "@/lib/config/mongoDB";
import EmailModel from "@/lib/models/EmailModel";
import { NextResponse } from "next/server";

//database connection install
const connectMongoDBDatabase = async () => {
    await connectMongoDB();
}

connectMongoDBDatabase();

//api ending point for post email
export async function POST(request){
    const formdata = request.formData();

    const emailData = {
        email: `${formdata.get('email')}`
    }

    try {
        await EmailModel.create(emailData);

        return NextResponse.json({success: true, msg:'Email subscription successfull' });

    } catch (error) {
        console.log(error);
        return NextResponse.json({success: false, msg:error.message})
        
    }
}

//api ending point for getting all email
export async function GET(){
    try {
        const emails = await EmailModel.find({});

        return NextResponse.json({success:true, emails});
    } catch (error) {
        console.log(error);
        return NextResponse.json({success: false,error: error.message});
    }
}

//api ending point for deleting email
export async function DELETE(request){
    const id = request.nextUrl.searchParams.get('id');

    try {
        await EmailModel.findByIdAndDelete(id);
        return NextResponse.json({success: true, msg: 'email deleted'});
    } catch (error) {
        console.log(error);
        return NextResponse.json({success: false, error: error.message});
    }
}