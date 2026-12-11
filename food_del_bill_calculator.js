const orderAmount = 50;
const membership = "SILVER";
const isWeekend = false;

if (orderAmount <= 0) {
  console.log("Invalid order amount");
} else {
  // 1. Base delivery fee (ranges -> if / else if)
  let deliveryFee = 0;

  if (orderAmount >= 500) {
    deliveryFee = 0;
  } else if (orderAmount >= 200) {
    deliveryFee = 30;
  } else {
    deliveryFee = 50;
  }

  // 2. Membership benefits (fixed picklist -> switch)
  let discount = 0;

  switch (membership) {
    case "GOLD":
      discount = orderAmount * 0.1;
      deliveryFee = 0;
      break;
    case "SILVER":
      discount = orderAmount * 0.05;
      break;
    case "NONE":
      discount = 0;
      break;
    default:
      console.log("Unknown membership");
  }

  // 3. Weekend surge (written once!)
  if (isWeekend && deliveryFee > 0) {
    deliveryFee += 15;
  }

  // 4. Final calculation (written once!)
  const finalTotal = orderAmount - discount + deliveryFee;
  console.log(`Final payable amount: ₹${finalTotal}`);
}







// let orderAmount = 300;
// let deliveryFee;
// let membershipType = 'GOLD';
// let discount = 0.00;
// let isWeekend = true;
// let discountAmount = 0;

// if (orderAmount <= 0) {
//     console.log('Invalid order amount');
// } else if (orderAmount >= 200 && orderAmount < 500) {
//     if (membershipType === 'GOLD') {
//         discount = 0.10;
//         deliveryFee = 0;
//         discountAmount = orderAmount * discount;
//         orderAmount = orderAmount - discountAmount + deliveryFee;
//         console.log(orderAmount);

//     } else if (membershipType === 'SILVER') {
//         discount = 0.05;
//         deliveryFee = 30;
//         if (isWeekend) {
//             deliveryFee += 15;
//         }
//                 discountAmount = orderAmount * discount;

//         orderAmount = orderAmount - discountAmount + deliveryFee;
//         console.log(orderAmount);

//     } else if (membershipType === 'NONE') {
//         discount = 0.00;
//         deliveryFee = 30;
//         if (isWeekend) {
//             deliveryFee += 15;
//         }
//         discountAmount = orderAmount * discount;
//         orderAmount = orderAmount - discountAmount + deliveryFee;
//         console.log(orderAmount);

//     } else{
//         console.log('Invalid membership type');
//     }
// } else if (orderAmount >= 500) {
//     if (membershipType === 'GOLD') {
//         discount = 0.10;
//         deliveryFee = 0;
//         discountAmount = orderAmount * discount;
//         orderAmount = orderAmount - discountAmount + deliveryFee;
//         console.log(orderAmount);
//     } else if (membershipType === 'SILVER') {
//         discount = 0.05;
//         deliveryFee = 0;
//         discountAmount = orderAmount * discount;
//         orderAmount = orderAmount - discountAmount + deliveryFee;
//         console.log(orderAmount);
//     }else if (membershipType === 'NONE') {
//         discount = 0.00;
//         deliveryFee = 0;
//         discountAmount = orderAmount * discount;
//         orderAmount = orderAmount - discountAmount + deliveryFee;
//         console.log(orderAmount);
//     }
//     else{
//         console.log('Invalid membership type');
//     }
// } else {
//     if (membershipType === 'GOLD') {
//         discount = 0.10;
//         deliveryFee = 0;
//         discountAmount = orderAmount * discount;
//         orderAmount = orderAmount - discountAmount + deliveryFee;
//         console.log(orderAmount);

//     } else if (membershipType === 'SILVER') {
//         discount = 0.05;
//         deliveryFee = 50;
//         if (isWeekend) {
//             deliveryFee += 15;
//         }
//         discountAmount = orderAmount * discount;
//         orderAmount = orderAmount - discountAmount + deliveryFee;
//         console.log(orderAmount);

//     } else if (membershipType === 'NONE') {
//         discount = 0.00;
//         deliveryFee = 50;
//         if (isWeekend) {
//             deliveryFee += 15;
//         }
//         discountAmount = orderAmount * discount;
//         orderAmount = orderAmount - discountAmount + deliveryFee;
//         console.log(orderAmount);

//     } else{
//         console.log('Invalid membership type');
//     }
// }