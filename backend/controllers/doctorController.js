import doctorModel from "../models/doctorModel.js";

export const changeAvailability = async (req, res) => {
	try {
		console.log(`body ${JSON.stringify(req.body)}`);
		const { docId } = req.body;

		const docData = await doctorModel.findById(docId);
		await doctorModel.findByIdAndUpdate(docId, { available: !docData.available });
		res.json({ success: true, message: "Availablity Changed" });
	} catch (error) {
		console.log(error);
		res.json({ success: false, message: error.message });
	}
};

export const listDoctors = async (req, res) => {
	try {
		const doctors = await doctorModel.find({}).select("-password -email");
		res.json({ success: true, doctors });
	} catch (error) {
		console.log(error);
		res.json({ success: false, message: error.message });
	}
};
