import type { Guide } from "./types";

/** English guide (NUD-217): the same chapters and sections as `de.ts`, labels as in `messages/en.json`. */
export const guideEn: Guide = {
  chapters: [
    {
      id: "start",
      title: "Getting started",
      intro:
        "Routenplanner has two entrances: the office on a computer or phone, and the driver app on a phone. A day goes like this: orders come in, you enter the quantities in the daily planning, send the two routes to the drivers, the drivers deliver, and at the end the money is settled.",
      sections: [
        {
          id: "start-login",
          title: "Logging in to the office",
          steps: [
            "On the start page choose “Office”.",
            "Enter your e-mail and password.",
            "Press “Log in”. You land on the overview.",
          ],
          hint: "Drivers log in on the start page under “Driver” with their username and PIN.",
        },
        {
          id: "start-menu",
          title: "The menu",
          text: "Everything is listed on the left. “Operations” is the daily work: Overview, Daily planning, Orders, Payments. Below that “Master data” (Customers, Products, Vehicles, Drivers) and “System” (Utilization, Settings, Guide).",
          hint: "At the top right you choose light or dark, the language (German, English, Chinese) and log out through your account.",
        },
        {
          id: "start-search",
          title: "Jump to any page",
          steps: [
            "Press Ctrl and K (Cmd and K on a Mac).",
            "Type a word, for example “Customers”.",
            "Press Enter.",
          ],
        },
        {
          id: "start-phone",
          title: "The office on a phone",
          text: "Every office page also works on a phone. At the bottom there is a bar with Overview, Daily planning, Orders and Customers. Everything else is under “More”.",
        },
        {
          id: "start-help",
          title: "This guide and the help",
          text: "You find this page in the menu under “Guide”. At the top you can ask a question in your own words. The answer comes from this guide and shows you where it is explained in detail.",
          href: "/admin/help",
        },
      ],
    },
    {
      id: "customers",
      title: "Customers",
      intro:
        "Every customer has an address, a point on the map, a parking spot, a key, photos and fixed settings for the driver.",
      sections: [
        {
          id: "customers-list",
          title: "Customer list",
          steps: [
            "Open “Customers” in the menu.",
            "Search at the top by number, name, street or town.",
            "Use the filters to show only customers with photos missing or without a parking spot. Under “Show” you also find archived customers.",
            "Click the name to open the customer.",
          ],
          href: "/admin/customers",
        },
        {
          id: "customers-new",
          title: "Adding a customer",
          steps: [
            "In the customer list press “New customer”.",
            "The app suggests the customer number.",
            "Enter the name as it is written on the shop, then street, postcode and town.",
            "“Search on the map” sets the point on the map. Check that it is right.",
            "Further down: delivery times, notes for the driver and whether there is a key (with its number).",
            "At the very bottom press “Add customer”.",
          ],
          hint: "A customer without a point on the map is not delivered. New customers are not in a standing tour yet (see “Edit standing tours”).",
          href: "/admin/customers/new",
        },
        {
          id: "customers-detail",
          title: "Viewing and changing a customer",
          text: "The customer page shows the delivery address, key, parking spots, recurring orders and photos.",
          steps: ["Open the customer.", "Press “Edit”, change, then “Save”."],
        },
        {
          id: "customers-switches",
          title: "Always invoice, always fridge, pays cash",
          text: "Three switches that apply on every delivery day.",
          steps: [
            "Open the customer, press “Edit” and scroll down a little.",
            "“Always hand an invoice”: the driver sees the “R” at every stop.",
            "“Always into the fridge”: the driver sees the snowflake at every stop.",
            "“Always pays cash”: in the daily planning the customer gets a field for the amount, and the driver has to collect before pressing “Delivered”.",
            "Press “Save”.",
          ],
          hint: "Only for one day? Invoice and fridge can be set for that delivery day right in the daily planning.",
        },
        {
          id: "customers-parking",
          title: "Parking spot",
          steps: [
            "On the customer page press “Add parking spot”.",
            "Set the point on the map and save.",
          ],
          hint: "The first parking spot is the default: the navigation takes the driver there. Drivers can also set a parking spot themselves on the phone.",
        },
        {
          id: "customers-photos",
          title: "Photos for the driver",
          text: "A photo of the entrance and one of the parking spot help new drivers. The driver sees them at the stop and can take them there too.",
          steps: [
            "On the customer page upload a photo under “Entrance” or “Parking spot”.",
            "Use “Replace photo” to swap an old one.",
          ],
        },
        {
          id: "customers-archive",
          title: "Archiving a customer",
          steps: ["Open the customer.", "Press “Archive” and confirm."],
          hint: "The customer disappears from the lists, the data stays. Under “Show”, “Archived” you find it again and can bring it back at any time.",
        },
      ],
    },
    {
      id: "masterdata",
      title: "Products, vehicles and drivers",
      intro: "You set these up once and rarely change them.",
      sections: [
        {
          id: "products",
          title: "Products",
          steps: [
            "Open “Products” in the menu.",
            "“New product” adds one.",
            "Use the switch to make a product active or inactive. Only active products can be ordered.",
            "Use the row's menu to edit a product or change the order in the lists.",
          ],
          href: "/admin/products",
        },
        {
          id: "vehicles",
          title: "Vehicles",
          steps: [
            "Open “Vehicles” in the menu.",
            "“New vehicle” adds one: name, number plate, how much it carries.",
            "Use the switch to make it active or inactive, and “Edit” to change it.",
          ],
          hint: "Every standing tour needs its own active vehicle. With two routes, two vehicles must be active.",
          href: "/admin/vehicles",
        },
        {
          id: "drivers",
          title: "Drivers",
          text: "Each driver has direct buttons: New PIN, Language, Hours, Deactivate, Delete. On a computer they are small icons, on a phone the word is shown as well.",
          href: "/admin/drivers",
        },
        {
          id: "drivers-new",
          title: "Adding a driver and the PIN",
          steps: [
            "Under “Drivers” press “Add driver”.",
            "Enter the display name, the username for logging in and the language of the driver app.",
            "Press “Create”. The app shows a 6-digit PIN.",
            "Copy the PIN or print the PIN slip and give it to the driver.",
          ],
          hint: "The PIN is shown only this once. Forgotten? Press “New PIN” at the driver: the old one stops working at once.",
        },
        {
          id: "drivers-schedule",
          title: "Working time",
          steps: ["At the driver press “Hours”.", "Tick the days, enter the times, save."],
          hint: "The “Utilization” page uses this working time.",
        },
        {
          id: "drivers-remove",
          title: "Deactivating or deleting a driver",
          text: "“Deactivate”: the driver can no longer log in, everything is kept. “Delete” removes the account, completed tours stay.",
          hint: "Deleting only works once the driver has no sent route from today on. Set another driver on the standing tour first.",
        },
        {
          id: "drivers-office",
          title: "Another office account",
          text: "The “Drivers” page has an “Administrators” area. “Add admin” gives another person in the office an account with e-mail and password (at least 10 characters).",
        },
      ],
    },
    {
      id: "orders",
      title: "Orders",
      intro:
        "An order says: which customer, which goods, on which day. For regular customers it is usually quicker right in the daily planning.",
      sections: [
        {
          id: "orders-list",
          title: "Order list",
          steps: [
            "Open “Orders” in the menu.",
            "At the top choose the day: next delivery day, today, this week or a range. Next to it a customer.",
            "“Filters” shows more filters.",
            "At the top you see the total of all products for the chosen day.",
            "The three dots in a row open details, edit or the customer.",
          ],
          href: "/admin/orders",
        },
        {
          id: "orders-new",
          title: "New order",
          steps: [
            "Under “Orders” press “New order”.",
            "Choose the customer. Typing is enough, the app searches as you type.",
            "Enter product and quantity, more with “Add product”.",
            "Fixed delivery day: if it stays empty, the app takes the next delivery day.",
            "Choose the payment: monthly bill or cash on delivery.",
            "“Save as confirmed”. Only a confirmed order is delivered.",
          ],
          hint: "With “Cash on delivery” an amount above € 0 is required, otherwise the order cannot be saved. The driver collects that amount.",
          href: "/admin/orders/new",
        },
        {
          id: "orders-recurring",
          title: "Recurring order",
          text: "The customer regularly gets the same goods. The app creates the orders by itself, as many days ahead as set in the settings.",
          steps: [
            "In “New order” enter customer, products and quantities.",
            "Press “Create recurring order”.",
            "Tick the delivery days, for example twice a week.",
            "Confirm with “Create recurring order”.",
          ],
          hint: "In the daily planning such rows show “from recurring order”. They only become orders with “Save quantities”.",
        },
        {
          id: "orders-detail",
          title: "Viewing an order",
          text: "The order shows goods, payment, amount, which route it is on and the history: who changed what and when. If it came from a photo, the photo is shown too.",
          steps: [
            "“Edit” changes it.",
            "“Copy to another date” creates it again for another day, as a draft.",
          ],
        },
        {
          id: "orders-cancel",
          title: "Cancelling an order",
          steps: ["Open the order.", "Press “Cancel order” and confirm."],
          hint: "After that it no longer counts and is not delivered. This also works after delivery. If the route is already with the driver, press “Send changes” in the daily planning afterwards.",
        },
      ],
    },
    {
      id: "photos",
      title: "Reading order photos automatically",
      intro:
        "Customers send orders as a photo or a message. The app reads them and fills in the order. An order only exists once you confirm it. The app never guesses: whatever it does not recognise for sure, it leaves open.",
      sections: [
        {
          id: "photos-inbox",
          title: "Photo inbox: many photos at once",
          steps: [
            "Under “Orders” press “Photo inbox”.",
            "Upload photos. Many at once is fine.",
            "The app reads every photo and shows the suggested customer and the recognised products. “1 unclear” means one product was not recognised.",
            "Press “Start checking”: the app shows one photo after the other.",
          ],
          href: "/admin/orders/inbox",
        },
        {
          id: "photos-review",
          title: "Checking a photo",
          text: "The photo on the left, the prepared order on the right. The mouse wheel makes the photo bigger.",
          steps: [
            "Check the customer. It is only a suggestion; if it is wrong, choose another.",
            "Compare products and quantities with the photo.",
            "“Confirm and next”: the order is saved, the next photo comes.",
            "“Skip”: the photo stays in the inbox. “Discard”: the photo is not an order.",
          ],
          hint: "“Not matched” means this product is not in the range. Add it by hand or leave it out. If the app does not know the sender, choose the customer yourself.",
        },
        {
          id: "photos-single",
          title: "Reading a single message",
          steps: [
            "Open “New order”.",
            "On the right paste the text of the customer's message or drop a picture.",
            "Press “Read automatically”. The app fills in products, quantities and delivery day.",
            "Choose the customer yourself, check and save.",
          ],
        },
      ],
    },
    {
      id: "planning",
      title: "Daily planning: the routes of the day",
      intro:
        "There are two fixed standing tours with two drivers. A day's route is the standing tour in its fixed order, with only the customers who ordered something. Quantities, invoice, fridge, cash amount and sending to the drivers all happen on this one page.",
      sections: [
        {
          id: "planning-overview",
          title: "How the page is built",
          text: "At the top you choose the delivery day. Every route has its own tab (for example “Stammtour 1”, “Stammtour 2”); the number next to it says how many stops it has that day. The “Other customers” tab holds everyone who is in no standing tour.",
          steps: [
            "Open “Daily planning” in the menu.",
            "Choose the delivery day. Saturday and Sunday are not delivery days; the page then jumps to Monday.",
            "Choose a driver and a vehicle for every route. That stays until you change it.",
          ],
          hint: "The state of the route is shown at the top: “Not sent” (the driver does not see it yet), “With the driver”, “Changes not sent”, “On the road”, “Done”.",
          href: "/admin/planning",
        },
        {
          id: "planning-quantities",
          title: "Entering quantities",
          steps: [
            "Open the route's tab.",
            "Enter the quantities at the customer: bags, crates, wonton dough. A customer with a quantity is a stop and gets a number.",
            "Without a quantity the customer is not delivered that day.",
            "Press “Save quantities”.",
          ],
          hint: "The order is always the standing tour's. The app does not re-sort anything.",
        },
        {
          id: "planning-marks",
          title: "Invoice and fridge: today or always",
          text: "The “For the driver” column has two buttons per customer: invoice and fridge.",
          steps: [
            "One click sets the tick for this delivery day only. It is saved at once.",
            "Another click removes it.",
            "A lock means: set to “always” at the customer. It cannot be switched off here, only at the customer.",
          ],
          hint: "A “today only” tick is off again on the next delivery day.",
        },
        {
          id: "planning-cash",
          title: "Cash customers: entering the amount",
          text: "Customers with “Always pays cash” have a “Cash” field in the daily planning.",
          steps: [
            "Enter the amount the driver should collect that day.",
            "Press “Save quantities”.",
          ],
          hint: "If the amount is missing, a message says so. Saving and sending only work once it is filled in.",
        },
        {
          id: "planning-extra",
          title: "Adding a customer without a standing tour",
          steps: [
            "Open the “Other customers” tab.",
            "Search for the customer (name, number, town).",
            "Press “Add” and enter the quantity.",
            "Press “Save quantities”.",
          ],
          hint: "The customer then appears in the matching route at the place with the smallest detour, marked “Extra”. They only ride along that day, the standing tour stays the same. This also applies to orders from the form or from a photo.",
        },
        {
          id: "planning-move",
          title: "Change route",
          text: "Every customer with a quantity has the “Change route” button, regular customers too.",
          steps: [
            "Press “Change route” at the customer.",
            "Choose which route and after which customer. “Automatic” takes the place with the smallest detour.",
            "Switch “Always on this route”: off means this delivery day only, on means permanently in this standing tour.",
            "Press “Move”.",
          ],
          hint: "Moved for today only, the customer shows “Today only”. The next day they are back in their standing tour. If the route is already with the driver, press “Send changes” afterwards.",
        },
        {
          id: "planning-send",
          title: "Send to drivers",
          steps: [
            "Check that every route has a driver and a vehicle.",
            "Press “Send to drivers”. One click sends all routes of the day.",
            "Then the route shows “With the driver”. Only now does the driver see the tour on the phone.",
          ],
          hint: "If a route is heavier than the vehicle carries, the app asks first. “Everything is with the drivers” means there is nothing new to send.",
        },
        {
          id: "planning-changes",
          title: "Sending changes later",
          text: "If a customer calls while the driver is already on the road, enter the new quantity and save. That route then shows “Changes not sent”; the other one stays as it is.",
          steps: [
            "Change the quantity, “Save quantities”.",
            "Press “Send changes”. The driver gets the new state.",
          ],
          hint: "Stops already delivered cannot be changed. The overview reminds you under “To do” when something has not been sent.",
        },
        {
          id: "planning-driver-change",
          title: "A driver is off sick",
          steps: [
            "Choose another driver for the route.",
            "Press “Send changes” (or “Send to drivers” if nothing was sent yet).",
          ],
          hint: "The change stays on the standing tour until you set it back.",
        },
        {
          id: "planning-map",
          title: "Map and load sheet",
          steps: [
            "After sending, the route has “Map”: it shows the stops in the route's order. Green is already delivered.",
            "“Load sheet” next to it shows what goes into the van. Stops are numbered from 1 to the last, in driving order.",
            "The load sheet can be printed.",
          ],
        },
        {
          id: "planning-standing",
          title: "Edit standing tours",
          steps: [
            "At the top of the daily planning press “Edit standing tours”.",
            "“+ Standing tour” adds a new one.",
            "Choose a name and a fixed driver.",
            "Tick the customers. Every customer belongs to exactly one standing tour.",
            "Press “Save”.",
          ],
          hint: "That is how new customers get into a standing tour. Single customers can also be moved with “Change route” and “Always on this route”.",
        },
      ],
    },
    {
      id: "driver",
      title: "The driver app on the phone",
      intro:
        "The driver logs in with username and PIN and ticks off one stop after the other. They see only today's tour, only open stops, and only at the current stop what the customer gets.",
      sections: [
        {
          id: "driver-login",
          title: "Logging in",
          steps: [
            "Choose the language at the top: German, English, Serbian, Czech or Chinese.",
            "Enter the username and the 6-digit PIN.",
            "Press “Log in”.",
          ],
        },
        {
          id: "driver-today",
          title: "Today's tour",
          text: "At the top progress and expected end, below that the next stop and all open stops in the order of the standing tour. The menu at the top right has night mode and log out.",
          hint: "The driver only sees the route once the office has sent it. Coming days are not shown.",
        },
        {
          id: "driver-symbols",
          title: "The symbols",
          text: "“R” in a circle means: hand over the invoice. The snowflake means: into the fridge. Tapping a symbol explains it in words.",
        },
        {
          id: "driver-departure",
          title: "Prepare departure",
          text: "Optional. The checklist asks for the tour's keys and the own items from the settings.",
          steps: ["Tap “Prepare departure”.", "Tick the items.", "Press “Leave now”."],
        },
        {
          id: "driver-stop",
          title: "A stop",
          steps: [
            "The next stop shows address, key number, symbols and what to hand over.",
            "“Start navigation” opens the navigation to the parking spot.",
            "“Details” shows everything: parking spot, photos of entrance and parking, notes. The driver can take photos there.",
            "After handing over press “Delivered”.",
          ],
        },
        {
          id: "driver-delivered",
          title: "Delivered and Undo",
          text: "After “Delivered” the stop disappears from the list and the next one moves up. For about 10 seconds “Undo” is shown at the bottom.",
          hint: "After that the office can no longer change the stop's quantities.",
        },
        {
          id: "driver-cash",
          title: "Collecting cash",
          steps: [
            "At a cash customer the amount to collect is shown.",
            "“Delivered” first opens the collection.",
            "Enter the amount actually received and press “Collected and delivered”.",
          ],
          hint: "With € 0 the stop does not count as delivered. If the driver gets less, the rest lands in the office under “Debts”. If the customer pays more, it is set off against their debts automatically.",
        },
        {
          id: "driver-problem",
          title: "Problem: call",
          steps: [
            "In the stop, through “Details”, press “Problem”.",
            "The app shows the number from the settings.",
            "“Call” dials it directly.",
          ],
          hint: "If a cash customer does not pay, that is also a case for “Problem” and a call.",
        },
        {
          id: "driver-map",
          title: "Map",
          text: "Instead of the list, the tour can be shown on the map.",
        },
      ],
    },
    {
      id: "control",
      title: "Keeping track in the office",
      intro: "While the drivers are out, you see everything in the office.",
      sections: [
        {
          id: "control-dashboard",
          title: "Overview",
          text: "At the top today's figures: completed stops, drivers on the road, problems, return. A problem appears at the very top at once; “View” jumps to the route. Below one row per driver, every dot is a stop: green delivered, red problem. The map shows where each driver last ticked off a stop.",
          href: "/admin",
        },
        {
          id: "control-route",
          title: "The route on the road",
          text: "In the daily planning every route shows “On the road”, how many stops are delivered and whether there is a problem. Every stop shows “delivered” or “Problem”.",
          href: "/admin/planning",
        },
        {
          id: "control-todo",
          title: "To do",
          text: "The overview reminds you under “To do” of reported problems, of routes with changes the driver does not have yet, and of customers without photos.",
        },
      ],
    },
    {
      id: "payments",
      title: "Payments",
      intro:
        "Two kinds: cash on delivery or monthly bill. The “Payments” page has two tabs: “Debts” and “Monthly bills”. Open amounts are only visible to you in the office, not to the driver.",
      sections: [
        {
          id: "payments-debts",
          title: "Debts",
          text: "Red “!!!” means something is open. At the top who owes the most, below per delivery: due, collected and what is still open.",
          href: "/admin/payments",
        },
        {
          id: "payments-receive",
          title: "Receiving cash in the office",
          steps: [
            "Under “Debts” press “Received” in the row.",
            "Enter how much came in now. Less is fine too; the rest stays open.",
            "Confirm “Received”.",
          ],
        },
        {
          id: "payments-offset",
          title: "Set off automatically",
          text: "If a customer pays the driver more than is due, the app sets the rest off against their old debts. Once everything is paid, the “!!!” disappear.",
        },
        {
          id: "payments-monthly",
          title: "Monthly bill",
          text: "All delivered orders of a customer in one month are on one bill. Anything not delivered is not on it.",
          steps: [
            "Open the “Monthly bills” tab and choose the customer.",
            "At the bottom you can add a correction, for example a discount or a surcharge.",
            "“Print” or save as PDF or CSV.",
            "Once it is paid, “Mark as paid”.",
          ],
          hint: "The app deletes paid orders, tours and monthly bills 30 days after payment. Unpaid ones stay. So only mark real payments as paid.",
        },
        {
          id: "payments-export",
          title: "Export for the accounts",
          steps: [
            "Scroll to the very bottom of the “Payments” page.",
            "Choose the month.",
            "Download the CSV.",
          ],
        },
      ],
    },
    {
      id: "system",
      title: "Utilization and settings",
      intro: "Rarely needed, but they have to be right.",
      sections: [
        {
          id: "utilization",
          title: "Utilization",
          text: "Shows per driver how much of their working time is planned, by day, week or month. Every driver needs a working time for it.",
          href: "/admin/utilization",
        },
        {
          id: "settings",
          title: "Settings",
          text: "Here you find the location of the factory (all routes start there), the delivery days, the departure time, the minutes per stop and how many days ahead recurring orders are created.",
          steps: ["Open “Settings” in the menu.", "Change.", "Press “Save”."],
          href: "/admin/settings",
        },
        {
          id: "settings-checklist",
          title: "Departure checklist",
          text: "Own items the driver ticks before leaving, for example delivery notes. The tour's keys are added by themselves.",
        },
        {
          id: "settings-problem",
          title: "Phone number for “Problem”",
          text: "The driver calls this number when tapping “Problem”. If a placeholder like +43 1 000 00 00 is still there, enter the real number and save.",
        },
      ],
    },
    {
      id: "faq",
      title: "When something does not work",
      intro: "The most common cases and what to do.",
      sections: [
        {
          id: "faq-not-sending",
          title: "“Send to drivers” does not work",
          steps: [
            "Does every route have a driver and a vehicle? Without both it cannot be sent.",
            "Is the vehicle active, and does every route have its own?",
            "Is the amount missing for a cash customer?",
            "Is the factory location set in the settings?",
            "Did anyone order anything for that day at all?",
          ],
        },
        {
          id: "faq-driver-sees-nothing",
          title: "The driver does not see the tour",
          steps: [
            "Was the route sent? The route must show “With the driver”.",
            "Is the right driver set on the route?",
            "Is the date right? The driver only sees today.",
            "Otherwise log out of the driver app and log in again.",
          ],
        },
        {
          id: "faq-customer-missing",
          title: "A customer is missing from the route",
          steps: [
            "Does the customer have a quantity? Without one they are not delivered.",
            "Is the order confirmed and not cancelled?",
            "Does the customer have a point on the map? Otherwise sending shows a note and they are not delivered.",
            "If they are in no standing tour, they are on the “Other customers” tab.",
          ],
        },
        {
          id: "faq-forgot-pin",
          title: "A driver forgot the PIN",
          steps: [
            "In the office under “Drivers” press “New PIN” at the driver.",
            "Pass on the new PIN. The old one no longer works.",
          ],
        },
        {
          id: "faq-wrong-delivered",
          title: "A stop was ticked off by mistake",
          text: "Right afterwards the driver can press “Undo”. Later the quantities of a delivered stop can no longer be changed. If more was delivered, create a new order; if less, edit or cancel the order and correct it on the bill.",
        },
      ],
    },
  ],
};
