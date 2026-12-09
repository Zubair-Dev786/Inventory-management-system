
-- 1. PRODUCTS
CREATE TABLE products (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_name TEXT NOT NULL UNIQUE,
    quantity INTEGER NOT NULL DEFAULT 0
);


-- 2. PURCHASES
CREATE TABLE purchases (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_id BIGINT NOT NULL REFERENCES products(id),
    supplier_name TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    purchase_price NUMERIC(10, 2) NOT NULL,
    purchase_date DATE DEFAULT CURRENT_DATE
);


-- 3. SALES
CREATE TABLE sales (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_id BIGINT NOT NULL REFERENCES products(id),
    customer_name TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    sale_price NUMERIC(10, 2) NOT NULL,
    sale_date DATE DEFAULT CURRENT_DATE
);


-- 4. EMPLOYEES
CREATE TABLE employees (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    role TEXT NOT NULL,
    salary NUMERIC(10, 2) NOT NULL,
    joining_date DATE NOT NULL
);


-- 5. SALARY PAYMENTS
CREATE TABLE salary_payments (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    employee_id BIGINT NOT NULL REFERENCES employees(id),
    amount NUMERIC(10, 2) NOT NULL,
    month DATE NOT NULL,
    paid_date DATE DEFAULT CURRENT_DATE,
    UNIQUE (employee_id, month)
);




