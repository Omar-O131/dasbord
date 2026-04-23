import React, { useState } from "react";
import {
  Package,
  Users,
  BarChart3,
  Globe,
  Tag,
  Folder,
  Star,
  MessageSquare,
} from "lucide-react";
import "../style/admin.css";

type PageKey =
  | "all-products"
  | "add-product"
  | "brands"
  | "categories"
  | "tags"
  | "badges"
  | "attributes"
  | "reviews"
  | "all-users"
  | "add-user"
  | "profile"
  | "orders-analysis"
  | "translatepress";

type MenuItem = {
  id: PageKey;
  label: string;
};

type MenuGroup = {
  title: string;
  icon: React.ElementType;
  items: MenuItem[];
};

const menuGroups: MenuGroup[] = [
  {
    title: "Products",
    icon: Package,
    items: [
      { id: "all-products", label: "All Products" },
      { id: "add-product", label: "Add new product" },
      { id: "brands", label: "Brands" },
      { id: "categories", label: "Categories" },
      { id: "tags", label: "Tags" },
      { id: "badges", label: "Badges" },
      { id: "attributes", label: "Attributes" },
      { id: "reviews", label: "Reviews" },
    ],
  },
  {
    title: "Users",
    icon: Users,
    items: [
      { id: "all-users", label: "All Users" },
      { id: "add-user", label: "Add User" },
      { id: "profile", label: "Profile" },
    ],
  },
  {
    title: "Orders Analysis",
    icon: BarChart3,
    items: [{ id: "orders-analysis", label: "Orders Analysis" }],
  },
  {
    title: "TranslatePress",
    icon: Globe,
    items: [{ id: "translatepress", label: "TranslatePress" }],
  },
];

const products = [
  { id: 1, name: "Glow Serum", price: "120 NIS", stock: 10 },
  { id: 2, name: "Lipstick", price: "85 NIS", stock: 22 },
  { id: 3, name: "Face Cream", price: "150 NIS", stock: 7 },
];

const users = [
  { id: 1, name: "Omar", role: "Admin", email: "omar@example.com" },
  { id: 2, name: "Sara", role: "Editor", email: "sara@example.com" },
  { id: 3, name: "Lina", role: "Customer", email: "lina@example.com" },
];

function Sidebar({
  activePage,
  setActivePage,
}: {
  activePage: PageKey;
  setActivePage: (page: PageKey) => void;
}) {
  return (
    <aside className="admin-sidebar">
      <h1 className="admin-sidebar-title">Admin Dashboard</h1>

      <div className="sidebar-groups">
        {menuGroups.map((group) => {
          const Icon = group.icon;

          return (
            <div key={group.title} className="sidebar-group">
              <div className="sidebar-group-header">
                <Icon size={18} />
                <span>{group.title}</span>
              </div>

              <div className="sidebar-items">
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActivePage(item.id)}
                    className={`sidebar-item ${
                      activePage === item.id ? "active" : ""
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}

function PageHeader({ title, text }: { title: string; text: string }) {
  return (
    <div className="page-header">
      <h2 className="page-header-title">{title}</h2>
      <p className="page-header-text">{text}</p>
    </div>
  );
}

function InfoCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="info-card">
      <p className="info-card-label">{title}</p>
      <h3 className="info-card-value">{value}</h3>
    </div>
  );
}

function SimpleTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: React.ReactNode[][];
}) {
  return (
    <div className="table-wrapper">
      <div className="table-scroll">
        <table className="simple-table">
          <thead>
            <tr>
              {headers.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Box({
  title,
  text,
  icon: Icon,
}: {
  title: string;
  text: string;
  icon: React.ElementType;
}) {
  return (
    <div className="manage-box">
      <div className="manage-icon">
        <Icon size={20} />
      </div>
      <h3 className="manage-title">{title}</h3>
      <p className="manage-text">{text}</p>
    </div>
  );
}

function ProductsPage() {
  return (
    <>
      <PageHeader title="All Products" text="Manage all your products here." />

      <SimpleTable
        headers={["Name", "Price", "Stock", "Action"]}
        rows={products.map((product) => [
          product.name,
          product.price,
          product.stock,
          <div className="action-buttons" key={product.id}>
            <button className="btn-edit">Edit</button>
            <button className="btn-delete">Delete</button>
          </div>,
        ])}
      />
    </>
  );
}

function AddProductPage() {
  return (
    <>
      <PageHeader title="Add New Product" text="Create a new product." />

      <div className="form-box">
        <div className="form-grid">
          <input className="form-input" placeholder="Product name" />
          <input className="form-input" placeholder="Price" />
          <input className="form-input" placeholder="Stock" />
          <input className="form-input" placeholder="Category" />
        </div>

        <textarea className="form-textarea" placeholder="Description" />

        <button className="btn-primary">Save Product</button>
      </div>
    </>
  );
}

function UsersPage() {
  return (
    <>
      <PageHeader title="All Users" text="Manage all users here." />

      <SimpleTable
        headers={["Name", "Role", "Email", "Action"]}
        rows={users.map((user) => [
          user.name,
          user.role,
          user.email,
          <div className="action-buttons" key={user.id}>
            <button className="btn-edit">Edit</button>
            <button className="btn-delete">Delete</button>
          </div>,
        ])}
      />
    </>
  );
}

function AddUserPage() {
  return (
    <>
      <PageHeader title="Add User" text="Create a new user." />

      <div className="form-box">
        <div className="form-grid">
          <input className="form-input" placeholder="Full name" />
          <input className="form-input" placeholder="Email" />
          <input className="form-input" placeholder="Role" />
          <input className="form-input" placeholder="Password" type="password" />
        </div>

        <button className="btn-primary">Create User</button>
      </div>
    </>
  );
}

function OrdersAnalysisPage() {
  return (
    <>
      <PageHeader title="Orders Analysis" text="Simple sales overview." />

      <div className="info-cards">
        <InfoCard title="Total Orders" value="1,248" />
        <InfoCard title="Revenue" value="92,400 NIS" />
        <InfoCard title="Customers" value="5,210" />
        <InfoCard title="Products" value="386" />
      </div>
    </>
  );
}

function SimpleManagePage({
  title,
  text,
  icon,
}: {
  title: string;
  text: string;
  icon: React.ElementType;
}) {
  return (
    <>
      <PageHeader title={title} text={text} />
      <Box title={title} text={text} icon={icon} />
    </>
  );
}

function MainContent({ page }: { page: PageKey }) {
  switch (page) {
    case "all-products":
      return <ProductsPage />;
    case "add-product":
      return <AddProductPage />;
    case "brands":
      return (
        <SimpleManagePage
          title="Brands"
          text="Manage your brands here."
          icon={Package}
        />
      );
    case "categories":
      return (
        <SimpleManagePage
          title="Categories"
          text="Manage your categories here."
          icon={Folder}
        />
      );
    case "tags":
      return (
        <SimpleManagePage
          title="Tags"
          text="Manage your tags here."
          icon={Tag}
        />
      );
    case "badges":
      return (
        <SimpleManagePage
          title="Badges"
          text="Manage your product badges here."
          icon={Star}
        />
      );
    case "attributes":
      return (
        <SimpleManagePage
          title="Attributes"
          text="Manage product attributes here."
          icon={Tag}
        />
      );
    case "reviews":
      return (
        <SimpleManagePage
          title="Reviews"
          text="Manage product reviews here."
          icon={MessageSquare}
        />
      );
    case "all-users":
      return <UsersPage />;
    case "add-user":
      return <AddUserPage />;
    case "profile":
      return (
        <SimpleManagePage
          title="Profile"
          text="Manage admin profile here."
          icon={Users}
        />
      );
    case "orders-analysis":
      return <OrdersAnalysisPage />;
    case "translatepress":
      return (
        <SimpleManagePage
          title="TranslatePress"
          text="Manage translations here."
          icon={Globe}
        />
      );
    default:
      return <OrdersAnalysisPage />;
  }
}

export default function AdminDashboard() {
  const [activePage, setActivePage] = useState<PageKey>("orders-analysis");

  return (
    <div className="admin-dashboard">
      <div className="admin-layout">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />

        <main className="admin-content">
          <div className="topbar">
            <div>
              <h2 className="topbar-title">Welcome Back, Admin</h2>
              <p className="topbar-text">Manage products, users, and store data easily.</p>
            </div>

            <div className="topbar-actions">
              <input className="topbar-search" type="text" placeholder="Search here..." />
              <button className="topbar-btn">+ Quick Action</button>
            </div>
          </div>

          <div className="content-area">
            <MainContent page={activePage} />
          </div>
        </main>
      </div>
    </div>
  );
}