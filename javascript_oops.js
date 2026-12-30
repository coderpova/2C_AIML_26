class Ecommerce{

    constructor(productId, productName, price){
        this.productId=productId;
        this.productName=productName;
        this.price = price;
    }

    grtdicountedprice(discount){
        return this.price-(this.price*discount /100);
    }

    display(){
        console.log("product id: ", this.productId);
        console.log("product name: ",this.productName);
        console.log("price: ",this.price);
    }

    static compare(p1,p2){
        if(p1>p2){
            console.log(p1.productName+ "has higher prize");
        }
        if(p2>p1){
            console.log(p2.productName+ "has higher prize");
        }
        else{
            console.log("both has same prize.");
        }
    }
}

class electronic_product{

    constructor(productId, productName, price, warrenty){
        this.productId= productId;
        this.productName= productName;
        this.price= price;
        this.warrenty= warrenty;
    }

    display(){
        console.log("product id: ", this.productId);
        console.log("product name: ",this.productName);
        console.log("price: ",this.price);
        console.log(" warrenty: ",this.warrenty,"years");
    }
}

