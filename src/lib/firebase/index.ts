export { firebaseConfig, isFirebaseConfigured, type FirebaseWebConfig } from "./config";
export { getFirebaseApp, getFirebaseAuth, getFirebaseDb } from "./app";
export {
  signInAdminWithEmail,
  signInAdminWithGoogle,
  signOutAdmin,
  subscribeToAdminAuth,
  verifyAdminAccess,
  type AdminAuthState,
  type AdminAuthStatus,
  type AdminProfile,
} from "./auth";
export {
  FIRESTORE_COLLECTIONS,
  createOrder,
  deleteProduct,
  fetchDashboardSummary,
  getSiteConfigDoc,
  listInquiries,
  listOrders,
  listProducts,
  logAdminAction,
  saveSiteConfigDoc,
  updateOrderStatus,
  upsertProduct,
  type DashboardSummary,
  type FirestoreInquiry,
  type FirestoreOrder,
  type FirestoreProduct,
  type OrderStatus,
  type StockStatus,
} from "./firestore";
