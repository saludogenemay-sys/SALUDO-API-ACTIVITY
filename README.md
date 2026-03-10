
# RESTful API Activity - Genemay Saludo

## Best Practices Implementation

**1. Environment Variables:**

- Why did we put `BASE_URI` in `.env` instead of hardcoding it?  
- Answer:  
We placed `BASE_URI` in the `.env` file to avoid hardcoding configuration values in the source code. This makes the application more flexible, secure, and easier to maintain because the base route can be changed without modifying the code. 


**2. Resource Modeling:**

- Why did we use plural nouns (e.g., `/dishes`) for our routes?  
- Answer:  
We use plural nouns because the routes represent collections of resources rather than a single item. For example, `/transactions` refers to all transaction records. This follows RESTful API conventions and makes the API easier to understand and consistent.

---

**3. Status Codes:**

- When do we use `201 Created` vs `200 OK`?  
- Answer:  
We use `201 Created` when a new resource is successfully created, such as after a POST request, while the `200 OK` is used when a request is successfully processed, such as retrieving, updating, or deleting data.

- Why is it important to return `404` instead of just an empty array or a generic error?  
- Answer:
Returning `404 Not Found` is important because it clearly tells the client that the requested resource does not exist. This improves error handling, prevents confusion, and helps developers quickly identify problems during debugging.

---

**4. Testing:**
- (Paste a screenshot of a successful GET request here)

### 404 Request - Retrieve All Transactions
![404 Request](./screenshots/404/404.png)
![404 Request](./screenshots/404/PUT-1.png)

### GET Request - Retrieve All Transactions
![GET Request](./screenshots/GET/GET.png)

---

## API Endpoints

**Base URL:** `http://localhost:3000/api/v1/transaction`
`http://localhost:3000/api/v1/transaction/1`,
`http://localhost:3000/api/v1/transaction/-1`


 GET  `/transaction`  Retrieve all transactions with optional filters |
 POST  `/transaction`  Create a new transaction |
 PUT  `/transaction/:id`  Update an existing transaction |
 DELETE  `/transaction/:id`  Delete a transaction |

## Running the Application

```bash
npm install
npm run dev
```

The server will run on `http://localhost:3000` with the API base URI at `/api/v1`.

"Why did I choose to Embed the [Review/Tag/Log]?"
-I chose to embed the Tags because tags are simple labels that belong only to a transaction. They're small data and, therefore, don't need to exist as a separate collection.

"Why did I choose to Reference the [Chef/User/Guest]?"I decided to reference the User table since it is probability that the user has done multiple transactions. It saves on data duplication if the user has their own table.

1. Authentication vs Authorization:
o What is the difference between Authentication and Authorization in our
code?
o Answer: Authentication verifies who the user is , while the Authorization determine what the user is allowed to do, for example only admin or manager can create a transactions, while customer or users cannot.
2. Security (bcrypt):
o Why did we use bcryptjs instead of saving passwords as plain text in
MongoDB?
o Answer: We use bcryptjs to hash passwords before storing them in the database, because the plain text passwords can be easily stolen if the database is compromised while the hashed password cannot be directly read or reversed, when a user logs in bcrytjs compares the entered password with the hashed password stored in the database to verify if they match to ensures user passwords remain protected even if the database is exposed.
3. JWT Structure:
o What does the protect middleware do when it receives a JWT from the
client?
o Answer: When the protect middleware receives a JWT from the client, it performs by checking the Authorization header to see if it contains a bearer token, and it can verifies the token using the secret key stored, and if the token is invalid or missing it returns a 401 Unauthorized error. The middleware ensures that onlt authenticated users can access protected routes. 