# BLA-BLA-POC

Overview:
The ride booking application will allow users to view a list of available cars, select a car of their choice, and book a
ride to their desired destination. Users will have access to information about the cars, including their
specifications, availability, and pricing. The application will provide a seamless booking experience for users and
efficient management of car listings for administrators.
Features:
User Features:
• User Registration/Login: Users can register an account or log in using existing credentials.
• View Car Listings: Users can browse through a list of available cars.
• Car Details: Users can view detailed information about each car, including model, make, year, features,
and pricing.
• Book a Ride: Users can select a car, specify the pickup and drop-off locations, and book a ride.
• Publish a ride: Same user can also use its account for publishing ride so that other people can book that
ride. Find a way of handling this conflict of same time booking and publishing the ride.
• View Booking History: Users can view their past ride bookings.
• View Publish History: Users can view their past published rides. While publishing ride there must be
functionality to provide in between drop locations with fare.

E.g. Let's say someone wants to publish a ride from Chandigarh to Kurukshetra via Ambala cantt. They should
have the option to enter this drop location of Ambala cantt with fare. And the person who wants to go to
Chandigarh to Ambala should be able to search that ride.
Admin Features:
• Admin Dashboard: Administrators have access to a dashboard for managing car listings.
• Add/Edit User accounts: Administrators can add new users or block some users because of fraudulent
behavior.
• Manage published rides: Administrators can update the availability of published rides.
• View User History: Administrators can view user history e.g. rides availed and rides published of a
specific user.
User Interface Design:
Clean and intuitive user interface design for easy navigation and seamless user experience.
Responsive design to ensure compatibility with various screen sizes and devices.
Consistent design elements and branding throughout the application.
Deployment: Create a Docker file for seamless deployment.