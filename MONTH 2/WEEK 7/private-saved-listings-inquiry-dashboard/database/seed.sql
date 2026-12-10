INSERT INTO listings (title, location, price)
SELECT *
FROM (
    VALUES
        ('Modern City Apartment', 'Chennai', 18000.00),
        ('Quiet Studio Home', 'Coimbatore', 12000.00),
        ('Family Villa', 'Madurai', 25000.00)
) AS sample_listings(title, location, price)
WHERE NOT EXISTS (
    SELECT 1 FROM listings
);