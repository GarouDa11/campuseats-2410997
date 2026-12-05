# Week 1 reflection

1. What is the difference between building a UI imperatively (plain DOM code) and
   declaratively (React)?
   react create a library and make easy for programmers to edit, not start from scratch.
   In plain DOM code, we have to manually creates,update and delete the elements. But in React ,the DOM code do automatically.

2. Why must a component name start with a capital letter?
   Standards naming jsx rules . The Uppercase at front means its a function or a class . For lowercase it is a standard for html tag

3. What does a fragment <>...</> do, and why not just use a <div>?
   the <> ... </> will able to groups multiple sibling elements without rendering an extra DOM node in browser. but if we use <div> might break CSS layouts grid.

4. Name one benefit of splitting the UI into small components.
   n term of UI UX , it allow user to easy allocate items while on programmers will easy to handle not disturbing other components.

# Week 6 reflection

1.Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

As i click the Place Order, handleSubmit from CheckoutForm will validates the form. It will call onPlaceOrders as it will be use by handlePlaceOrder in CartPage. From the placeOrders, there is batch.commit() to save the orders without clearing or empty the cart when the write on order is succeed

2.Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

orders is a top level collection because order belongs to the student and vendor. This allow me to query by studentUid for student page and by vendorId for vendor's page.
Each order will copies VendorName with item's name and price as Firestore has no joins function. thus it can show everything in a document. This allow old orders are kept correctly. If a vendor change a price or deletes item, the old order still shows what student have bought to keep in record

3.Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

The data is stored in the orders/{orderId} document, inside the items array ; ItemId, name, price, qty and note.
note: note?.trim() ?? "" is then writen in placeOrders. OrdersPage.jsx reads the code and gets its data from the onSnapshot query in subscribeToMyOrders.

          <ul>
            {order.items.map((i) => (
              <li key={i.itemId}>
                {i.qty} × {i.name}
                {i.note && <span className="muted"> ({i.note})</span>}
              </li>
            ))}
          </ul>

# Week 7 Reflection

1.Copy one rule from your firestore. rules (the order or the
menu rule) and explain it line by line: who is allowed, and which
condition stops everyone else.

      match /menu/{itemId} {
        allow read: if true;
        allow write: (signedIn() && vendorOwner(vendorId) == request.auth.uid);
      }

This code is for the vendors' menu collection of items. the allow read : if true is used so that everyone can preview the menu available in the vendor without login. as for allow write, only if the user is signed in and a vendorOwner for can update or delete their menus in their own vendor according to their Uid. condition (signedIn() && vendorOwner(vendorId) == request.auth.uid)

2.For users, vendors, menu and orders: who can read and who
can write each one, according to your rules?

users
read: everyone (sign in) can read their own profile
write: a person can only create a profile as a student first. role can be change by admin only or delete users.

vendors
read: everyone can see approved stalls.
write: a student can apply for a stall selling items but unapproved. To be visible, requires admin approval.

menu
read:  everyone can read  menu without logging in.
write: only vendors owner can manage their own menu in the dashboard to add new menu , update stock or delete.

orders
read: student, vendors and admins can read their orders.
write: student can only create the orders and only change pickup time or cancel order in Received state. The vendor can move the status of orders.

3.Why is hiding the vendor buttons in React not enough to stop a
student changing a menu price? What actually stops it?

To keep the website on security , so that student unable to do web exploitation such as editting the menu price and send straight to the firestore. Therfore. adding a firestore.rules it acts as the verification to allow person to do action. For example, only owner with a specific uid can change the menu price.