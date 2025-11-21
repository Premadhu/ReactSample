import AddressForm from "./orderForm";

function BillingForm(props){
    function myfnc(){
        alert("Clicked");
    }

    return(

        <div className="containerForm">
            <form action="" className="form1">
                <h2>{props.type}Form</h2>
                <label htmlFor="fullname">Fullname</label>
                <input type="text" id="fullname" name="fullname" placeholder="Enter the Full name"/>
                <label htmlFor="emailadd">Email</label>
                <input type="text" id="emailadd" name="emailadd" placeholder="Enter the Email address"/>
                <label htmlFor="phoneno">Phone Number</label>
                <input type="text" id="phoneno" name="phoneno" placeholder="Enter the Phone number"/>
                <AddressForm/>
                <button onClick={()=>alert("placed this order")}>Place order</button>
            </form>
             
        </div>

    );
}
export default BillingForm