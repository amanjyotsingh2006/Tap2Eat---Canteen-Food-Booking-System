import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import LoginPage from "./pages/Login/LoginPage";
import RegisterPage from "./pages/Register/RegisterPage";
import LandingPage from "./pages/Landing/LandingPage";

// Customer Pages
import HomePage from "./pages/Customer/Dashboard/DashboardPage";
import ExploreMenuPage from "./pages/Customer/Menu/MenuPage";
import FavouritesPage from "./pages/Customer/Favourite/MyFavouritePage";
import OrdersPage from "./pages/Customer/Order/MyOrderPage";
import FoodDetailPage from "./pages/Customer/Food_Detail/FoodDetailPage";
import CheckoutPage from "./pages/Customer/Checkout/CheckoutPage";
import CartPage from "./pages/Customer/Cart/CartPage";
import Notifications from "./pages/Customer/Notification/NotificationPage";
import OrderConfirmation from "./pages/Customer/Order_Confirmation/OrderConfirmationPage";
import RatingsReviews from "./pages/Customer/Review/FoodReviewPage";
import ProfileSettings from "./pages/Customer/Profile/ProfilePage";
import TrackOrder from "./pages/Customer/Order_Tracking/OrderTrackingPage";

// Admin Pages
import AdminDashboard from "./pages/Admin/Dashboard/DashboardPage";
import ManageOrders from "./pages/Admin/Order_Management/OrderManagementPage";
import ManageFoodItems from "./pages/Admin/Food_Management/FoodManagementPage";
import ManageCategories from "./pages/Admin/Category_Management/CategoryManagementPage";
import ManageCustomers from "./pages/Admin/Customer_Management/CustomerManagementPage";
import PaymentsManagement from "./pages/Admin/Payment_Management/PaymentManagementPage";
import ReviewsManagement from "./pages/Admin/Review_Management/ReviewManagementPage";
import NotificationsManagement from "./pages/Admin/Notification_Management/NotificationManagementPage";
import AdminProfile from "./pages/Admin/Profile/ProfilePage";
import AddFoodItem from "./pages/Admin/Food_Management/AddFoodPage";
import EditFoodPage from "./pages/Admin/Food_Management/EditFoodPage";
import AddCategory from "./pages/Admin/Category_Management/AddCategoryPage";

import AdminLayout from "./components/AdminLayout.jsx";
 
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/landing" replace />} />

        {/* Public Routes */}
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Customer Routes */}
        <Route path="/dashboard" element={<HomePage />} />
        <Route path="/menu" element={<ExploreMenuPage />} />
        <Route path="/favourites" element={<FavouritesPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/food-detail/:id" element={<FoodDetailPage />} />
        <Route path="/food-review/:foodId" element={<RatingsReviews />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-confirmation/:id" element={<OrderConfirmation />} />
        <Route path="/order-track/:id" element={<TrackOrder />} />
        <Route path="/notification" element={<Notifications />} />
        <Route path="/profile" element={<ProfileSettings />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>

          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="orders" element={<ManageOrders />} />

          <Route path="foods" element={<ManageFoodItems />} />
          <Route path="add-food" element={<AddFoodItem />} />
          <Route path="foods/edit/:id" element={<EditFoodPage />} />

          <Route path="categories" element={<ManageCategories />} />
          <Route path="categories/add" element={<AddCategory />} />

          <Route path="customers" element={<ManageCustomers />} />
          <Route path="payments" element={<PaymentsManagement />} />
          <Route path="reviews" element={<ReviewsManagement />} />
          <Route path="notifications" element={<NotificationsManagement />} />
          <Route path="profile" element={<AdminProfile />} />

        </Route>

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/landing" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;