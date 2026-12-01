package config

import (
	"database/sql"

	_ "modernc.org/sqlite"
)

var DB *sql.DB

func InitDB() error {
	var err error
	DB, err = sql.Open("sqlite", "studiospend.db")
	if err != nil {
		return err
	}
	if err := DB.Ping(); err != nil {
		return err
	}

	schema := `
PRAGMA foreign_keys = ON;

-- Expense wali categories - jo gaya hai
CREATE TABLE IF NOT EXISTS expense_categories (
    id          INTEGER PRIMARY KEY,
    name        TEXT    NOT NULL UNIQUE COLLATE NOCASE
                        CHECK (length(trim(name)) > 0),
    created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

-- Sales wali categories - jo aaya hai
CREATE TABLE IF NOT EXISTS sales_categories (
    id          INTEGER PRIMARY KEY,
    name        TEXT    NOT NULL UNIQUE COLLATE NOCASE
                        CHECK (length(trim(name)) > 0),
    created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

-- Expenses - jo gaya hai, kharcha wala
CREATE TABLE IF NOT EXISTS expenses (
    id             INTEGER PRIMARY KEY,
    title          TEXT    NOT NULL DEFAULT '',
    category_id    INTEGER NOT NULL REFERENCES expense_categories(id) ON DELETE RESTRICT,
    amount         INTEGER NOT NULL CHECK (amount > 0),
    description    TEXT    NOT NULL DEFAULT ''
                           CHECK (length(description) <= 500),
    comment        TEXT    NOT NULL DEFAULT ''
                           CHECK (length(comment) <= 500),
    payment_method TEXT    NOT NULL DEFAULT 'cash'
                           CHECK (payment_method IN ('cash', 'jazzcash', 'easypaisa', 'bank')),
    spent_on       TEXT    NOT NULL DEFAULT (date('now'))
                           CHECK (date(spent_on) IS NOT NULL),
    created_at     TEXT    NOT NULL DEFAULT (datetime('now')),
    updated_at     TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_expenses_category ON expenses(category_id);
CREATE INDEX IF NOT EXISTS idx_expenses_spent_on ON expenses(spent_on);
CREATE INDEX IF NOT EXISTS idx_expenses_payment ON expenses(payment_method);

-- Sales - jo aaya hai, kamai wala
CREATE TABLE IF NOT EXISTS sales (
    id             INTEGER PRIMARY KEY,
    title          TEXT    NOT NULL DEFAULT '',
    category_id    INTEGER NOT NULL REFERENCES sales_categories(id) ON DELETE RESTRICT,
    amount         INTEGER NOT NULL CHECK (amount > 0),
    description    TEXT    NOT NULL DEFAULT ''
                           CHECK (length(description) <= 500),
    comment        TEXT    NOT NULL DEFAULT ''
                           CHECK (length(comment) <= 500),
    payment_method TEXT    NOT NULL DEFAULT 'cash'
                           CHECK (payment_method IN ('cash', 'jazzcash', 'easypaisa', 'bank')),
    received_on    TEXT    NOT NULL DEFAULT (date('now'))
                           CHECK (date(received_on) IS NOT NULL),
    created_at     TEXT    NOT NULL DEFAULT (datetime('now')),
    updated_at     TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_sales_category ON sales(category_id);
CREATE INDEX IF NOT EXISTS idx_sales_received_on ON sales(received_on);
CREATE INDEX IF NOT EXISTS idx_sales_payment ON sales(payment_method);

-- Shop wali
CREATE TABLE IF NOT EXISTS shop (
    id          INTEGER PRIMARY KEY CHECK (id = 1),
    shop_name   TEXT NOT NULL,
    owner_name  TEXT NOT NULL,
    phone       TEXT NOT NULL,
    address     TEXT NOT NULL,
    created_at  TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Settings wali
CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Seed - Expense wali categories - single single wali
INSERT OR IGNORE INTO expense_categories (name) VALUES ('Rent');
INSERT OR IGNORE INTO expense_categories (name) VALUES ('Electricity');
INSERT OR IGNORE INTO expense_categories (name) VALUES ('Camera Gear');
INSERT OR IGNORE INTO expense_categories (name) VALUES ('Printing');
INSERT OR IGNORE INTO expense_categories (name) VALUES ('Paper & Ink');
INSERT OR IGNORE INTO expense_categories (name) VALUES ('Staff');
INSERT OR IGNORE INTO expense_categories (name) VALUES ('Transport');
INSERT OR IGNORE INTO expense_categories (name) VALUES ('Food & Tea');
INSERT OR IGNORE INTO expense_categories (name) VALUES ('Other');

-- Seed - Sales wali categories - single single wali
INSERT OR IGNORE INTO sales_categories (name) VALUES ('Photo Shoot');
INSERT OR IGNORE INTO sales_categories (name) VALUES ('Portrait Photography');
INSERT OR IGNORE INTO sales_categories (name) VALUES ('Cinematic Videography');
INSERT OR IGNORE INTO sales_categories (name) VALUES ('Passport / Visa Photo');
INSERT OR IGNORE INTO sales_categories (name) VALUES ('Urgent Photo - 5 Min');
INSERT OR IGNORE INTO sales_categories (name) VALUES ('Photo Prints');
INSERT OR IGNORE INTO sales_categories (name) VALUES ('Color / B&W Prints');
INSERT OR IGNORE INTO sales_categories (name) VALUES ('Photo Album');
INSERT OR IGNORE INTO sales_categories (name) VALUES ('Photo Frame');
INSERT OR IGNORE INTO sales_categories (name) VALUES ('Crystal Frame');
INSERT OR IGNORE INTO sales_categories (name) VALUES ('PVC Card Print');
INSERT OR IGNORE INTO sales_categories (name) VALUES ('Book Binding');
INSERT OR IGNORE INTO sales_categories (name) VALUES ('Scanning');
INSERT OR IGNORE INTO sales_categories (name) VALUES ('Other');
`
	_, err = DB.Exec(schema)
	return err
}
