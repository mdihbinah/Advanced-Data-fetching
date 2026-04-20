import Link from 'next/link';
import React from 'react';

const BooksPage = async() => {
    const res = await fetch('http://localhost:5000/books', {cache: 'no-store'})
    const books = await res.json()
    return (
        <div>
            <h1>Books: {books.length}</h1>
            <div className="">
                {
                    books.map((book, index) => <div key={index} className="border border-primary p-3 m-4">
                        <h1>{book.title}</h1>
                        <Link href={`/books/${book.id}`} ><button className='btn btn-primary'>Show Details</button></Link>
                    </div> )
                }
            </div>
        </div>
    );
};

export default BooksPage;