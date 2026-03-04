/* =========================================================
   🔥 FIREBASE CONTEXT SETUP
   Handles:
   - Firebase initialization
   - Authentication (Email / Google)
   - Firestore (Books & Orders)
   - Cloudinary image uploads
========================================================= */

// =====================
// 📦 React Imports
// =====================
import { createContext, useContext, useEffect, useState } from "react";

// =====================
// 🔥 Firebase Core
// =====================
import { initializeApp } from "firebase/app";

// =====================
// 🔐 Firebase Authentication
// =====================
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
} from "firebase/auth";

// =====================
// 🗄️ Firestore Database
// =====================
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  getDoc,
  serverTimestamp,
  query,
  where,
} from "firebase/firestore";

// =====================
// ⚙️ Firebase Configuration
// =====================
const firebaseConfig = {
  apiKey: "AIzaSyBj-XsUTnDJj5Zk6pVNzahV0jn_PL-bOi8",
  authDomain: "bookify-2c620.firebaseapp.com",
  projectId: "bookify-2c620",
  messagingSenderId: "504611764750",
  appId: "1:504611764750:web:33f7886034e7a5f7d35a5f",
};

// =====================
// 🚀 Firebase Initialization
// =====================
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const firestore = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

// =====================
// 🌍 Firebase Context
// =====================
const FirebaseContext = createContext(null);

// Custom hook
export const useFirebase = () => useContext(FirebaseContext);

// =========================================================
// ☁️ Cloudinary Image Upload
// =========================================================
const uploadToCloudinary = async (file) => {
  if (!file) throw new Error("No image selected");

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "book_upload");

  const response = await fetch(
    "https://api.cloudinary.com/v1_1/ddpvfq0ou/image/upload",
    { method: "POST", body: formData }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error?.message || "Image upload failed");
  }

  return data.secure_url;
};

// =========================================================
// 🧠 Firebase Provider
// =========================================================
export const FireBaseProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // 🔄 Track auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // =====================
  // 🔐 AUTH FUNCTIONS
  // =====================
  const signUpWithEmailAndPassword = (email, password) =>
    createUserWithEmailAndPassword(auth, email, password);

  const loginWithEmailAndPassword = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  const signInWithGoogle = () => signInWithPopup(auth, googleProvider);

  // =====================
  // 📚 BOOK FUNCTIONS
  // =====================
  const createList = async (name, isbn, price, coverPic) => {
    if (!user) throw new Error("User not logged in");

    const imageURL = await uploadToCloudinary(coverPic);

    return await addDoc(collection(firestore, "book"), {
      name,
      isbn,
      price,
      imageURL,
      userID: user.uid,
      userEmail: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      createdAt: serverTimestamp(),
    });
  };

  const listAllBooks = async () => {
    const snapshot = await getDocs(collection(firestore, "book"));
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  };

  const getById = async (id) => {
    const bookRef = doc(firestore, "book", id);
    const snapshot = await getDoc(bookRef);
    if (!snapshot.exists()) throw new Error("Book not found");
    return { id: snapshot.id, ...snapshot.data() };
  };

  // =====================
  // 📦 ORDER FUNCTIONS
  // =====================
  const createBookOrder = async (book, bookId, qty) => {
    if (!user) throw new Error("User not logged in");
    if (!bookId) throw new Error("Book ID missing");
    if (!book) throw new Error("Book data missing");

    return await addDoc(
      collection(firestore, "book", bookId, "orders"),
      {
        userID: user.uid,
        userEmail: user.email,
        qty,
        imageURL: book.imageURL,
        createdAt: serverTimestamp(),
      }
    );
  };

  const fetchOrdersByUser = async (userId) => {
    const orders = [];
    const bookSnapshot = await getDocs(collection(firestore, "book"));

    for (const bookDoc of bookSnapshot.docs) {
      const ordersSnapshot = await getDocs(
        collection(firestore, "book", bookDoc.id, "orders")
      );

      orders.push(
        ...ordersSnapshot.docs
          .map((doc) => ({ id: doc.id, bookId: bookDoc.id, ...doc.data() }))
          .filter((o) => o.userID === userId)
      );
    }

    return orders;
  };

  // =====================
  // 🌐 PROVIDER VALUE
  // =====================
  return (
    <FirebaseContext.Provider
      value={{
        // Auth
        signUpWithEmailAndPassword,
        loginWithEmailAndPassword,
        signInWithGoogle,

        // Books
        createList,
        listAllBooks,
        getById,

        // Orders
        createBookOrder,
        fetchOrdersByUser,

        // User
        user,
        isLogin: !!user,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
};
