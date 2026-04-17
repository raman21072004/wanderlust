const express=require('express');
const app=express();
const mongoose=require('mongoose');
const Listing=require('./models/listing.js');
const path=require('path');
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));
const method=require('method-override');
app.use(method('_method'));
app.use(express.urlencoded({extended:true}));
// const {listingSchema}=require('./schema.js');
const ejsMate=require('ejs-mate');

// async error wrapper helpers
const wrapAsync = fn => {
    return function (req, res, next) {
        fn(req, res, next).catch(next);
    };
};
app.use(express.static(path.join(__dirname,'public')));
app.engine('ejs',ejsMate);
const MONGO_URL='mongodb://localhost:27017/wanderlust';
async function main(){
    await mongoose.connect(MONGO_URL);
    console.log('Connected to MongoDB');
}
main().then(() => {
    console.log('Main function completed successfully');
}).catch(err => {
    console.log(err);
});
app.get('/',async (req,res)=>{
    const allListings=await Listing.find({});
    res.render('listings/index.ejs',{allListings});
});
app.get('/listings',async (req,res)=>{
    const allListings=await Listing.find({});
    res.render('listings/index.ejs',{allListings});

});
app.get('/listings/new',(req,res)=>{
    res.render('listings/new.ejs', { errors: [], listing: {} });
});
app.get('/listings/:id',async (req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id);
    res.render('listings/show.ejs',{listing});
}); 
app.post('/listings', async (req, res) => {
    const listingData = req.body.listing || {};

    try {
        const newListing = new Listing(listingData);
        await newListing.save();
        return res.redirect('/listings');
    } catch (err) {
        console.error(err);

        if (err.name === 'ValidationError') {
            const errors = Object.values(err.errors).map(e => e.message);
            return res.status(400).render('listings/new', {
                errors,
                listing: listingData
            });
        }

        return res.status(500).send('Internal Server Error');
    }
});
app.get('/listings/:id/edit',async (req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id);
    res.render('listings/edit.ejs',{listing});
});
app.put('/listings/:id', wrapAsync(async (req, res, next) => {
    let {id}=req.params;
    try {
        await Listing.findByIdAndUpdate(id, req.body.listings, {
            runValidators: true,
            context: 'query',
            returnDocument: 'after'
        });
        return res.redirect(`/listings/${id}`);
    } catch (err) {
        if (err.name === 'ValidationError' || err.name === 'CastError') {
            const errors = err.name === 'ValidationError' ? Object.values(err.errors).map(e => e.message) : [err.message];
            const listing = { _id: id, ...req.body.listings };
            return res.status(400).render('listings/edit', { errors, listing });
        }
        throw err;
    }
}));
app.delete('/listings/:id',async (req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect('/listings');
});

app.get('/privacy', (req, res) => {
    res.render('privacy');
});

app.get('/terms', (req, res) => {
    res.render('terms');
});

// global error handler
app.use((err, req, res, next) => {
    console.error(err);
    if (err.name === 'ValidationError' || err.name === 'CastError') {
        return res.status(400).send('Invalid input: please check your values.');
    }
    res.status(500).send('Internal server error');
});

// app.get('/testlistings', async (req,res)=>{
//     let newListing=new Listing({
//         title:'Beautiful Beach',
//         description:'A beautiful beach with crystal clear water and white sand.',
//         price:100,
//         location:'Maldives',    
//         country:'Maldives'
//     });
//     await newListing.save();
//     res.send('Test listing created');
// });
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});