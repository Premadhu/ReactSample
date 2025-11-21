function AddressForm() {
	return (
		<div>
			{/* <h2>{type} Form</h2> */}
            <label htmlFor="address">Address</label>
			<textarea id="address" name="address" placeholder="Enter the  Street address" />
			<label htmlFor="city">City</label>
			<input type="text" id="city" name="city" placeholder="Enter the City" />
			<label htmlFor="state">State</label>
			<input type="text" id="state" name="state" placeholder="Enter the State" />
			<label htmlFor="pincode">Pincode</label>
			<input type="text" id="pincode" name="pincode" placeholder="Enter the Pincode" />
			<label htmlFor="pincode">Country</label>
			<select name="country" id="country">
				<option value="">Select Country</option>
				<option value="India">India</option>
				<option value="USA">United States</option>
				<option value="UK">United Kingdom</option>
				<option value="Canada">Canada</option>
			</select>
		</div>
	);
}
export default AddressForm;