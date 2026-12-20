# Hiking API

This is our school project: an API for hiking trails in Georgia, like Mestia to Ushguli,
Gergeti Trinity or the Truso valley. People can share trails, review them and join group hikes.

We used Node.js, Express, MongoDB with Mongoose, sessions for login, and Socket.IO for live updates.

## What it does

You don't need an account to look around: you can see the approved trails, filter them
by region, difficulty or length, and read the reviews.

Once you register and log in, you can add your own trails. A new trail is not public right away,
an admin has to approve it first. You can also leave a review on a trail (a rating from 1 to 5
and a comment), but only one per trail, and not on a trail you added yourself.

Guides can organise group hikes on approved trails. Other users can join a hike or leave it.
You can't join if the group is already full, if the date has passed, or if you're the guide.

## Live updates

We added WebSocket with Socket.IO. If you open http://localhost:3000/hikes.html, you'll see
the hikes and how many people joined. The number changes by itself when someone joins or leaves,
no need to refresh. The guide gets a message when a new person joins, and everyone who joined
gets a message if the guide cancels the hike.

## Who can do what

- Only the person who added a trail (or an admin) can edit or delete it
- Only an admin can approve trails
- Only guides (or an admin) can create hikes
- Only the guide of a hike (or an admin) can cancel it

If something is wrong, the API answers with a clear status code: 400 for bad data, 401 if you're
not logged in, 403 if you're not allowed, 404 if it doesn't exist, and 409 for conflicts
(for example a second review or a full hike). Passwords are hashed with bcrypt and never sent back.

## Database

We have four collections: `users`, `trails`, `reviews` and `hikes`. People who joined a hike
are saved in the hike itself, in a `participants` list.

## How to run it

1. Start MongoDB on your computer (`mongod`).
2. Install the packages and create your `.env` file:
   ```
   npm install
   cp .env.example .env
   ```
   Put your own value for `SESSION_SECRET` in `.env`.
3. Start the server:
   ```
   npm run dev
   ```
4. The API runs on http://localhost:3000 and the live page is at http://localhost:3000/hikes.html.

## Testing

All our requests are saved in Bruno, in the `hiking-api/` folder. Choose the `local` environment.
To test guide or admin actions, change the user's `role` in MongoDB Compass and log in again.

## Team

Mariami Melikidze and Salome Dighmelashvili