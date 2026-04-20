export const generateStaticParams = async() =>{
    const res = await fetch('http://localhost:5000/books')
    const books = await res.json()
    return books.slice(1,2).map(book => ({'bookId': book.id}))
}


const BookDetails = async({params}) => {
    const {bookId} = await params
    const res = await fetch(`http://localhost:5000/books/${bookId}`)
    const book = await res.json()

    return (
        <div>
            <h1>Book Details: {bookId} </h1>
            <div className="">
                <h1 className='font-bold'>{book.title}</h1>
                <h2>{book.author}</h2>
                <p className='text-red-400'>{book.category}</p>
                <h3>${book.price}</h3>
            </div>
        </div>
    );
};

export default BookDetails;