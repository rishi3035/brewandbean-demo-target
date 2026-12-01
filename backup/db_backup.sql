-- DEMO TARGET: exposed database backup. Fictional data only.
-- MySQL dump 10.13
CREATE TABLE users (id INT, email VARCHAR(255), password_md5 CHAR(32));
INSERT INTO users VALUES (1,'owner@brewandbean.example','0192023a7bbd73250516f069df18b500');
INSERT INTO users VALUES (2,'staff@brewandbean.example','5f4dcc3b5aa765d61d8327deb882cf99');
