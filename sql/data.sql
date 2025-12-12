-- producers
INSERT INTO producer (name) VALUES
('1492 Pictures'),('20th Century Fox'),('Dimension Films'),('Entertainment Partners Ltd.'),
('Jim Henson Productions'),('Lee Mendelson Films'),('Liberty Films'),('MGM Television'),
('Metro-Goldwyn-Mayer (MGM)'),('Mirage Productions'),('Netflix'),('Netflix Animation'),
('New Line Cinema'),('Paramount Pictures'),('Rankin/Bass Productions'),('Renown Pictures Corporation'),
('TriStar Pictures'),('Touchstone Pictures'),('Universal Pictures'),('Walt Disney Pictures'),
('Warner Bros.'),('Warner Bros. Pictures');

-- directors
INSERT INTO director (name) VALUES
('Bill Melendez'),('Bob Clark'),('Brian Henson'),('Chris Columbus'),('Clay Kaytis'),('Clea DuVall'),
('Clive Donner'),('Frank Capra'),('George Seaton'),('Henry Selick'),('Jeremiah S. Chechik'),
('Joe Dante'),('John McTiernan'),('John Pasquin'),('Jon Favreau'),('Jules Bass'),('Larry Roemer'),
('Luke Snellin'),('Michael Mayer'),('Richard Curtis'),('Richard Donner'),('Robert Zemeckis'),
('Sergio Pablos'),('Terry Zwigoff');

-- streaming_platform
INSERT INTO streaming_platform (name) VALUES
('Amazon Prime Video'),('Apple TV+'),('Disney+'),('HBO Max'),('Hulu'),
('Max'),('Netflix'),('Paramount+'),('Peacock');

-- program
INSERT INTO program (title, yr_released, runtime, producer_id, format, program_rating, rating, img_url, description) VALUES
('A Charlie Brown Christmas',1965,'00:25:00',6,'Animated','TV-G',8.3,'images/A Charlie Brown Christmas.jpg','A depressed Charlie Brown, frustrated by the commercialism of Christmas, goes with Linus to get a Christmas tree and show the Peanuts gang the holiday''s true meaning.'),
('A Christmas Carol (1951)',1951,'01:26:00',16,'Live-Action','Not Rated',8.1,'images/A Christmas Carol (1951).jpg','Alastair Sim is Ebenezer Scrooge, a bitter miser who is visited by three ghosts on Christmas Eve and given one final chance at redemption.'),
('A Christmas Carol (1984)',1984,'01:40:00',4,'Live-Action','TV-PG',7.8,'images/A Christmas Carol (1984).jpg','A newer adaptation of the classic Christmas tale of finding the spirit of Christmas. Scrooge must face the ghosts of Christmas Past, Present, and Future to reflect on his actions'),
('A Christmas Story',1983,'01:33:00',9,'Live-Action','PG',7.9,'images/A Christmas Story.jpg','In 1940s Indiana, young Ralphie schemes, dreams, and pleads for the ultimate Christmas gift — an Official Red Ryder Carbine-Action Two-Hundred-Shot Range Model Air Rifle'),
('Bad Santa',2003,'01:32:00',3,'Live-Action','R',7.0,'images/Bad Santa.jpg','A cynical, foul-mouthed department store Santa and his elf sidekick plan to rob the mall on Christmas Eve until a troubled kid helps him rediscover the spirit of the season.'),
('Die Hard',1988,'02:12:00',2,'Live-Action','R',8.2,'images/Die Hard.jpg','NYPD detective John McClane finds himself fighting terrorists led by Hans Gruber in a Los Angeles skyscraper on Christmas Eve.'),
('Elf',2003,'01:37:00',13,'Live-Action','PG',7.1,'images/Elf.jpg','After being accidentally transported to New York City, Buddy, a human raised by elves at the North Pole, leaves to find his real father and spread Christmas cheer in the city.'),
('Frosty the Snowman',1969,'00:25:00',15,'Animated','TV-G',7.3,'images/Frosty the Snowman.jpg','A magical hat brings Frosty the Snowman to life, leading to an adventure with a young girl to the North Pole before he melts.'),
('Gremlins',1984,'01:46:00',21,'Live-Action','PG',7.3,'images/Gremlins.jpg','A young boy receives a creature called a Mogwai for Christmas, but when the rules are broken, mischievous gremlins wreak havoc in the town.'),
('Happiest Season',2020,'01:42:00',17,'Live-Action','PG-13',6.6,'images/Happiest Season.jpg','When Abby''s girlfriend Harper plans to come out to her conservative parents at Christmas, a snowstorm and family secrets turn the holiday upside down.'),
('Home Alone',1990,'01:43:00',2,'Live-Action','PG',7.7,'images/Home Alone.jpg','Kevin McCallister, accidentally left behind when his family flies to Paris for Christmas, protects his home from two burglars using various traps.'),
('How the Grinch Stole Christmas!',1966,'00:26:00',8,'Animated','TV-G',8.3,'images/How the Grinch Stole Christmas.jpg','The Grinch is a bitter creature who plots to steal Christmas from the cheerful Whos in Whoville.'),
('It''s a Wonderful Life',1946,'02:10:00',7,'Live-Action','PG',8.6,'images/Its a Wonderful Life.jpg','George Bailey, a kind-hearted man, sees what life would have been like without him after an angel shows him the impact he''s had on his town.'),
('Klaus',2019,'01:36:00',12,'Animated','PG',8.2,'images/Klaus.jpg','A lonely postman and a reclusive toymaker form a friendship that accidentally creates the legend of Santa Claus.'),
('Love Actually',2003,'02:15:00',19,'Live-Action','R',7.6,'images/Love Actually.jpg','Ten stories exploring love, heartbreak, and redemption in London during the hectic month before Christmas.'),
('Miracle on 34th Street',1947,'01:36:00',2,'Live-Action','Not Rated',7.9,'images/Miracle on 34th Street.jpg','When a department store Santa claims to be the real Kris Kringle and is put on trial, a young lawyer and a little girl help prove that miracles can happen.'),
('National Lampoons Christmas Vacation',1989,'01:37:00',21,'Live-Action','PG-13',7.5,'images/National Lampoons Christmas Vacation.jpg','Clark Griswold wants to give his family the perfect old-fashioned Christmas, but everything that can go wrong does.'),
('Rudolph the Red-Nosed Reindeer',1964,'00:47:00',15,'Stop-Motion','TV-G',8.0,'images/Rudolph the Red-Nosed Reindeer.jpg','Young Rudolph, mocked for his bright red nose, runs away but is eventually chosen to guide Santa''s sleigh through a storm, saving Christmas.'),
('Scrooged',1988,'01:41:00',10,'Live-Action','PG-13',6.9,'images/Scrooged.jpg','A new take on the classic; A TV executive must face three ghosts of Christmas to self-reflect on his actions in life.'),
('Single All the Way',2021,'01:39:00',11,'Live-Action','TV-14',6.2,'images/Single All the Way.jpg','Desperate to avoid judgment about being single, Peter convinces his best friend Nick to pose as his boyfriend for Christmas.'),
('The Christmas Chronicles',2018,'01:44:00',1,'Live-Action','PG',7.0,'images/The Christmas Chronicles.jpg','After accidentally crashing Santa''s sleigh, siblings Kate and Teddy must help Santa save Christmas before it''s too late.'),
('The Muppet Christmas Carol',1992,'01:26:00',5,'Live-Action','G',7.8,'images/The Muppet Christmas Carol.jpg','The Muppets bring Charles Dickens'' classic tale to life.'),
('The Nightmare Before Christmas',1993,'01:16:00',18,'Stop-Motion','PG',7.9,'images/The Nightmare Before Christmas.jpg','Jack Skellington, the Pumpkin King of Halloween Town, becomes obsessed with Christmas and tries to take it over, but he finds out the holiday is trickier to master than he imagined.'),
('The Polar Express',2004,'01:40:00',22,'Animated','G',6.6,'images/The Polar Express.jpg','A young boy who doubts Santa''s existence boards a mysterious train bound for the North Pole on Christmas Eve.'),
('The Santa Clause',1994,'01:37:00',20,'Live-Action','PG',6.6,'images/The Santa Clause.jpg','When Scott Calvin accidentally causes Santa to fall off his roof, he begins slowly transforming into the new Santa Claus.')
ON DUPLICATE KEY UPDATE description = VALUES(description);

-- actor
INSERT INTO actor (first_name,last_name) VALUES
('Peter','Robbins'),('Christopher','Shea'),('Bill','Melendez'),('Tracy','Stratford'),
('Alastair','Sim'),('Kathleen','Harrison'),('Mervyn','Johns'),('George C.','Scott'),
('Frank','Finlay'),('Peter','Billingsley'),('Melinda','Dillon'),('Darren','McGavin'),
('Ian','Petrella'),('Billy Bob','Thornton'),('Tony','Cox'),('Brett','Kelly'),
('Bruce','Willis'),('Alan','Rickman'),('Bonnie','Bedelia'),('Reginald','VelJohnson'),
('Will','Ferrell'),('James','Caan'),('Zooey','Deschanel'),('Mary','Steenburgen'),
('Edward','Asner'),('Jackie','Vernon'),('June','Foray'),('Paul','Soles'),
('Zach','Galligan'),('Phoebe','Cates'),('Hoyt','Axton'),('Kristen','Stewart'),
('Mackenzie','Davis'),('Dan','Levy'),('Aubrey','Plaza'),('Macaulay','Culkin'),
('Joe','Pesci'),('Daniel','Stern'),('Catherine','O''Hara'),('John','Heard'),
('Boris','Karloff'),('Thurl','Ravenscroft'),('James','Stewart'),('Donna','Reed'),
('Lionel','Barrymore'),('Henry','Travers'),('Jason','Schwartzman'),('J.K.','Simmons'),
('Rashida','Jones'),('Joan','Cusack'),('Hugh','Grant'),('Emma','Thompson'),
('Keira','Knightley'),('Colin','Firth'),('Edmund','Gwenn'),('Maureen','O''Hara'),
('John','Payne'),('Natalie','Wood'),('Chevy','Chase'),('Beverly','D''Angelo'),
('Randy','Quaid'),('Billie Mae','Richards'),('Burl','Ives'),('Larry','Mann'),
('Bill','Murray'),('Karen','Allen'),('John','Forsythe'),('Michael','Urie'),
('Philemon','Chambers'),('Kurt','Russell'),('Darby','Camp'),('Michael','Caine'),
('Dave','Goelz'),('Steve','Whitmire'),('Chris','Sarandon'),('Danny','Elfman'),
('Tom','Hanks'),('Tim','Allen'),('Judge','Reinhold'),('Wendy','Crewson'),('Eric','Lloyd');

-- director_to_program
INSERT INTO director_to_program (program_id,director_id) VALUES
(1,1),(2,7),(3,7),(4,2),(5,24),(6,13),(7,15),(8,16),(9,12),(10,6),
(11,4),(12,16),(13,8),(14,23),(15,20),(16,9),(17,11),(18,17),(19,21),(20,19),
(21,5),(22,3),(23,10),(24,22),(25,14);

-- actor_to_program
INSERT INTO actor_to_program (program_id,actor_id) VALUES
(1,1),(1,2),(1,3),(1,4),
(2,5),(2,6),(2,7),
(3,8),(3,9),
(4,10),(4,11),(4,12),(4,13),
(5,14),(5,15),(5,16),
(6,17),(6,18),(6,19),(6,20),
(7,21),(7,22),(7,23),(7,24),(7,25),
(8,26),(8,27),(8,28),
(9,29),(9,30),(9,31),
(10,32),(10,33),(10,34),(10,35),
(11,36),(11,37),(11,38),(11,39),(11,40),
(12,41),(12,42),
(13,44),(13,45),(13,46),(13,47),
(14,48),(14,49),(14,50),(14,51),
(15,52),(15,53),(15,54),(15,55),
(16,56),(16,57),(16,58),(16,59),
(17,60),(17,61),(17,62),
(18,63),(18,64),(18,65),
(19,66),(19,67),(19,68),
(20,69),(20,70),
(21,71),(21,72),
(22,73),(22,74),(22,75),
(23,76),(23,77),(23,78),
(24,79),(24,80),
(25,81),(25,82),(25,83),(25,84);

-- program_to_streaming
INSERT INTO program_to_streaming (program_id,platform_id) VALUES
(1,2),(2,1),(3,1),(4,4),(5,5),(6,3),(7,4),(8,1),(9,4),(10,5),
(11,3),(12,4),(13,1),(14,7),(15,7),(16,3),(17,4),(18,1),(19,8),(20,7),
(21,7),(22,3),(23,3),(24,4),(25,3);