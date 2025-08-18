import jwt from 'jsonwebtoken';

export const authAdmin = (req, res, next) => {
	const atoken = req.headers.atoken;
	console.log(process.env.JWT_SECRET);
	console.log(atoken);

	if (!atoken) {
		res.json({ success: false, message: "NOT AUTHORIZED" });
	}

	const decode = jwt.verify(atoken, process.env.JWT_SECRET);
	console.log("decoded value:", decode);

	if (decode.email != process.env.ADMIN_EMAIL || decode.password != process.env.ADMIN_PASSWORD) {
		res.json({ success: false, message: "NOT AUTHORIZED" });
	}


	next();
};
