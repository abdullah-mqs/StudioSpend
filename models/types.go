package models

type PaymentMethod string

const (
	PaymentCash      PaymentMethod = "cash"
	PaymentJazzCash  PaymentMethod = "jazzcash"
	PaymentEasyPaisa PaymentMethod = "easypaisa"
	PaymentBank      PaymentMethod = "bank"
)

type ExpenseCategory struct {
	ID        int64  `json:"id"`
	Name      string `json:"name"`
	CreatedAt string `json:"createdAt"`
}

type SalesCategory struct {
	ID        int64  `json:"id"`
	Name      string `json:"name"`
	CreatedAt string `json:"createdAt"`
}

type Expense struct {
	ID            int64         `json:"id"`
	Title         string        `json:"title"`
	CategoryID    int64         `json:"categoryId"`
	Amount        int64         `json:"amount"` // paisa mein
	Description   string        `json:"description"`
	Comment       string        `json:"comment"`
	PaymentMethod PaymentMethod `json:"paymentMethod"`
	SpentOn       string        `json:"spentOn"` // YYYY-MM-DD
	CreatedAt     string        `json:"createdAt"`
	UpdatedAt     string        `json:"updatedAt"`
}

type Sale struct {
	ID            int64         `json:"id"`
	Title         string        `json:"title"`
	CategoryID    int64         `json:"categoryId"`
	Amount        int64         `json:"amount"` // paisa mein
	Description   string        `json:"description"`
	Comment       string        `json:"comment"`
	PaymentMethod PaymentMethod `json:"paymentMethod"`
	ReceivedOn    string        `json:"receivedOn"` // YYYY-MM-DD
	CreatedAt     string        `json:"createdAt"`
	UpdatedAt     string        `json:"updatedAt"`
}

type Shop struct {
	ID        int64  `json:"id"`
	ShopName  string `json:"shopName"`
	OwnerName string `json:"ownerName"`
	Phone     string `json:"phone"`
	Address   string `json:"address"`
	CreatedAt string `json:"createdAt"`
	UpdatedAt string `json:"updatedAt"`
}

type Setting struct {
	Key       string `json:"key"`
	Value     string `json:"value"`
	UpdatedAt string `json:"updatedAt"`
}
