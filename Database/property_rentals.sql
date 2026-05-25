CREATE DATABASE india_rental;

USE india_rental;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100),
  phone VARCHAR(20),
  email VARCHAR(100),
  password VARCHAR(255),
  role VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE property (
  id INT AUTO_INCREMENT PRIMARY KEY,
  listedBy VARCHAR(100),
  city VARCHAR(100),
  state VARCHAR(100),
  pincode VARCHAR(20),
  address TEXT,
  propertyType VARCHAR(100),
  bedrooms INT,
  bathrooms INT,
  rentPerNight DECIMAL(10,2),
  description TEXT,
  image VARCHAR(255),
  latitude VARCHAR(100),
  longitude VARCHAR(100)
);


CREATE TABLE bookings ( 
   id INT AUTO_INCREMENT PRIMARY KEY, 
   propertyId INT, 
   userId INT, 
   checkIn DATE, 
   checkOut DATE, 
   guests INT, 
   totalAmount DECIMAL(10,2), 
   paymentStatus VARCHAR(50) );

CREATE TABLE reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  propertyId INT,
  userId INT,
  rating INT,
  review TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE tours (
  id INT AUTO_INCREMENT PRIMARY KEY,
  propertyId INT,
  userId INT,
  visitDate DATE,
  visitTime VARCHAR(50),
  status VARCHAR(50)
);

select * from india_rental.users u ;

select * from india_rental.property p ;

select * from india_rental.bookings b ;

drop table india_rental.property ;
