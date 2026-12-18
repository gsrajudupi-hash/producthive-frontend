export class Dealer {
    
  constructor(
    fname = "",
    lname = "",
    email = "",
    password = "",
    phoneNo = "",
    dob = "",
    street = "",
    city = "",
    pincode = "",
  ) {
    this.fname = fname;
    this.lname = lname;
    this.email = email;
    this.password = password;
    this.phoneNo = phoneNo;
    this.dob = dob;

    // Nested Address object
    this.address = {
      street: street,
      city: city,
      pincode: pincode,
    };
  }
}
