-- The menu follows the four pillars. (No site data existed when this was written; later edits in Admin > Menu are kept.)
DELETE FROM menu_items;
INSERT INTO menu_items (label, url, position) VALUES
 ('English Learning', '/english-learning', 1),
 ('Interactive Tools', '/tools', 2),
 ('Tests & Exercises', '/practice', 3),
 ('Learning Resources', '/resources', 4),
 ('Mock tests', '/mock', 5),
 ('Dialogues', '/dialogues', 6),
 ('About', '/page/about', 7),
 ('Contact', '/page/contact', 8);
