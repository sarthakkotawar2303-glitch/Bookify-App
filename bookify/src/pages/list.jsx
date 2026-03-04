import React, { useState } from 'react'
import { useFirebase } from '../context/firebase'

const ListPage = () => {
    const [name, setName] = useState("")
    const [isbnNumber, setIsbnNumber] = useState("")
    const [price, setPrice] = useState("")
    const [coverPic, setCoverPic] = useState(null)

    const firebase = useFirebase()

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!coverPic) {
            alert("Please select a cover image")
            return
        }
        await firebase.createList(name, isbnNumber, price, coverPic)
    }

    return (
        <div
            className="py-5 d-flex justify-content-center align-items-start"
            style={{
                minHeight: "100vh",
                background: "linear-gradient(180deg, #eef2f7 0%, #e2e8f0 100%)",
            }}
        >
            <form
                onSubmit={handleSubmit}
                className="bg-white p-5 rounded-4 shadow-lg"
                style={{ width: "100%", maxWidth: 500 }}
            >
                <h3 className="text-center fw-bold mb-4" style={{ letterSpacing: "0.5px" }}>
                    Add New Book
                </h3>

                <div className="mb-3">
                    <label className="form-label fw-semibold">Book Name</label>
                    <input
                        type="text"
                        className="form-control shadow-sm border-1 rounded-3"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={{ transition: "0.3s" }}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label fw-semibold">ISBN</label>
                    <input
                        type="text"
                        className="form-control shadow-sm border-1 rounded-3"
                        value={isbnNumber}
                        onChange={(e) => setIsbnNumber(e.target.value)}
                        style={{ transition: "0.3s" }}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label fw-semibold">Price</label>
                    <input
                        type="text"
                        className="form-control shadow-sm border-1 rounded-3"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        style={{ transition: "0.3s" }}
                    />
                </div>

                <div className="mb-4">
                    <label className="form-label fw-semibold">Cover Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        className="form-control shadow-sm border-1 rounded-3"
                        onChange={(e) => setCoverPic(e.target.files[0])}
                    />
                </div>

                <button
                    type="submit"
                    className="btn btn-primary w-100 py-2 fw-semibold shadow-sm"
                    style={{
                        transition: "0.3s",
                        letterSpacing: "0.5px",
                    }}
                >
                    Create
                </button>
            </form>
        </div>
    )
}

export default ListPage
