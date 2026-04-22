import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import {db} from "./firebase";

export const createDocument=async (collectionName,data) => {
    try {
        const docRef=await addDoc(collection(db,collectionName),data);
        console.log("Documnet Created Successfully with ID:",docRef.id);
        return docRef.id;
    } catch (error) {
        console.log("we are facing error", error);
    }
}

export const fetchDocument = async (collectionName) => {
    try {
        const querySnapshot = await getDocs(collection(db, collectionName));
        const alldocs = [];

        querySnapshot.forEach((doc) => {
            alldocs.push({ id: doc.id, ...doc.data() });
        });

        return alldocs;
    } catch (error) {
        console.log(error);
    }
};

export const updateDocument = async (collectionName, docId, data) => {
    try {
        const docRef = doc(db, collectionName, docId)
        await updateDoc(docRef, data)
        console.log("Document updated:", docId)
    } catch (error) {
        console.error("Error updating document:", error);
    }
}

export const deleteDocument = async (collectionName, docId) => {
    try {
        const docRef = doc(db, collectionName, docId)
        await deleteDoc(docRef)
    } catch (error) {
        console.log(error)
    }
}