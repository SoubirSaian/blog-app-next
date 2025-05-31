import connectMongoDB from "@/lib/config/mongoDB";
import blogModel from "@/lib/models/blogModel";
import { NextRequest, NextResponse } from "next/server";

//database connection complete
const loadDatabaseConnection = async () => {
    await connectMongoDB();
}

loadDatabaseConnection();

//api endpoint to get all existing blog from DB
export async function GET(request){
    const blogId = await request.nextUrl.searchParams.get('id');

    if(bookId){
        const blog = await blogModel.findById(blog);
        return NextResponse.json({blog});
    }
    else{

        const allBlog = await blogModel.find({});
        return NextResponse.json({allBlog, success:true});
    }
}

//api endpoint for adding new book in Database
 export async function POST(request){
     const formdata = await request.formData();
    
    console.log(formdata);
    
    
    const timestamp = Date.now();
    //upload image in nextjs public folder
    const image = formdata.get('image');
    const imageByteData = await image.arrayBuffer();
    const buffer = Buffer.from(imageByteData);
    const path = `./public/${timestamp}_${image.name}`;
    await writeFile(path,buffer);

    const imgUrl = `${timestamp}_${image.name}`;

    const blogData = {
        title: `${formdata.get('title')}`,
        description: `${formdata.get('description')}`,
        category: `${formdata.get('category')}`,
        author: `${formdata.get('author')}`,
        image: `${imgUrl}`,
        authorImg: `${formdata.get('authorImg')}`
    }
    // console.log(bookData);
    
    //prisma connect and upload book data
    // await prisma.book.create({
    //     data: bookData
    // })

    await blogModel.create(blogData);
     
     return NextResponse.json({success: true, msg: 'new blog added'});

 }

//api endpoint to delete book
export async function DELETE(request){
    const id = await request.nextUrl.searchParams.get('id');
    try {
        
        const blog = await blogModel.findById(id);
        //to delete book image from public folder
        fs.unlink(`./public${blog.image}`,()=>{});

        //delete book from database
        await blogModel.findByIdAndDelete(id);

        return NextResponse.json({success:true,msg:'Deleted successfully'});
    } catch (error) {
        console.log(error);
        return NextResponse.json({success:false,msg:'failed to delete', error});
    }
}