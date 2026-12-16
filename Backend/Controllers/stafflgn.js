const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const User=require('../models/user');
const { createOrder, getPaymentStatus } = require('../Services/cashfreeService');
const Tollfeepayment=require('../models/tollfeepayment');
const Vehicle = require('../models/vehicle');

function isstringinvalid(string){
    if(string == undefined || string.length ===0){
        return true
    }
    else{
        return false
    }
}

const generateAccessToken = (id, username) => {
    return jwt.sign({ userId : id, email: username } ,'secretkey');
}

const Stafflgn = async (req,res)=>{
try{
    console.log(req.body,"req.body");
const { username, password } = req.body;
if(isstringinvalid(username) || isstringinvalid(password)){
        return res.status(400).json({message: 'EMail id or password is missing ', success: false})
    }
    const user  = await User.findOne({ where : { email:username }})
        if(user){
           bcrypt.compare(password, user.hash, (err, result) => {
           if(err){
            throw new Error('Something went wrong')
           }
            if(result === true){
                return res.status(200).json({success: true, message: "User logged in successfully", token1: generateAccessToken(user.id,user.email)});
                
            }
            else{
            return res.status(400).json({success: false, message: 'Password is incorrect'})
           }
        })
        } else {
            return res.status(404).json({success: false, message: 'User Doesnot exitst'})
        }
    }catch(err){
        res.status(500).json({message: err, success: false})
    }
}

const collecttoll=async(req,res)=>{
const {plaza,vehicleClass,plate,driverName,paymentMethod,amount,notes}=req.body;
const vehicle=await Vehicle.findOne({where:{plate:plate}});
if (!vehicle) {
  return res.status(404).json({
    message: "Vehicle not found"
  });
}
 const owner_id=vehicle.owner_id;
 const orderId = "ORDER-" + Date.now();
  const orderAmount = amount;
  const orderCurrency = "INR";
  const customerID =`${owner_id}`;
  const customerPhone = "9697532999";
  plaza ;
  vehicleClass;
  driverName;
  paymentMethod;
  notes;

  try {
    //* Create an order in Cashfree and get the payment session ID
    const paymentSessionId = await createOrder(
      orderId,
      orderAmount,
      orderCurrency,
      customerID,
      customerPhone,
    );

    //* Save payment details to the database
    await Tollfeepayment.create({
      plaza,vehicleClass,plate,driverName,paymentMethod,amount,notes,
      paymentStatus: "Pending",
      customerID:vehicle.owner_id,orderId
    });

    res.json({ paymentSessionId, orderId });
  } catch (error) {
    console.error("Error processing payment:", error.message);
    res.status(500).json({ message: "Error processing payment" });
  }
};

exports.getPaymentStatus = async (req, res) => {

  try {
    const orderStatus = await getPaymentStatus(req.params.orderId);

    // Update payment status in the database 
    const order = await Tollfeepayment.findOne({ where:{orderId:req.params.orderId} });
    order.paymentStatus = orderStatus;
    await order.save();   
  } catch (error) {
    console.error("Error fetching payment status:", error.message);
    res.status(500).json({ message: "Error fetching payment status" });
  }
}
module.exports = {
    Stafflgn,
    generateAccessToken,
    collecttoll
}