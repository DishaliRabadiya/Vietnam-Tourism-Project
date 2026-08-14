const Booking = require("../models/Booking");
const Package = require("../models/Package");

const createBooking = async (req, res) => {
  try {
    const { packageId, travelDate, numberOfTravelers } = req.body;

    // Validate request
    if (!packageId || !travelDate || !numberOfTravelers) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Check package exists
    const packageData = await Package.findById(packageId);

    if (!packageData) {
      return res.status(404).json({
        message: "Package not found",
      });
    }

    // Calculate total price
    const totalPrice =
      packageData.price * numberOfTravelers;

    // Create booking
    const booking = await Booking.create({
      user: req.user.id,
      package: packageId,
      travelDate,
      numberOfTravelers,
      totalPrice,
    });

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user.id,
    })
      .populate("package")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getBookingById = async(req, res)=>{
    try{
        const booking = await Booking.findById(req.params.id)
          .populate("package","title price image duration destination")
          .populate("user","name email");

          if(!booking){
            return res.status(404).json({
                success: false,
                message: "Booking not found",
            });
          }

          //Security check
          if(booking.user._id.toString() !== req.user.id){
            return res.status(403).json({
                success:false,
                message: "Accss  Denied",
            });
          }

          res.status(200).json({
            success: true,
            booking,
          });     
    }
    catch(error){
        console.error(error);

        res.status(500).json({
           success: false,
           message: "Server Error",
        });
    }
};

const cancelBooking = async(req, res)=>{
    try{
        const booking = await Booking.findById(req.params.id);

        if(!booking){
            return res.status(404).json({
                success: false,
                message: "Booking not found",
            });
        }

        //check booking ownership
        if(booking.user.toString() !== req.user.id){
            return res.status(403).json({
                success: false,
                message:"Access Denied",
            });
        }

        //Prevent cancelling twice
        if(booking.bookingStatus === "Cancelled"){
            return res.status(400).json({
                success: false,
                message: "Booking is already cancelled",
            });
        }

        booking.bookingstatus = "Cancelled";

        await booking.save();

        res.status(200).json({
            success: true,
            message: "Booking cancelled Successfully",
            booking,
        });
    }catch(error){
        console.error(error);

        res.status(500).json({
            success:false,
            message: "Server Error",
        });
    }
};

const getAllBookings = async(req,res) =>{
    try{
        const bookings = await Booking.find()
          .populate("user","name email")
          .populate("package","title price")
          .sort({ createAt: -1 });

          res.status(200).json({
            success: true,
            count: bookings.length,
            bookings,
          });    
    } catch(error){
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};

const updateBookingStatus = async ( req, res) =>{
    try{
        const{ bookingStatus } = req.body;

        const allowedStatus = [
            "Pending",
            "Confirmed",
            "Cancelled",
        ];

        if(!allowedStatus.includes(bookingStatus)){
            return res.status(400).json({
                success: false,
                message: "Invalid booking status",
            });
        }

        const booking = await Booking.findById(req.params.id);

        if(!booking){
            return res.status(404).json({
                success: false,
                message: "Booking not found",
            });
        }

        booking.bookingStatus = bookingStatus;

        await booking.save();

        res.status(200).json({
            success: true,
            message: "Booking status updated successfully",
            booking,
        });
    } catch(error){
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};

module.exports = {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
  getAllBookings,
  updateBookingStatus,
};