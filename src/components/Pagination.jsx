
import { useGlobal } from "../context/global"


function Pagination() {
    const { currentPage, setCurrentPage, totalPages } = useGlobal()

    const nextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1)
        }
    }
    const prevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1)
        }
    }

    return (
        <div className='w-full  justify-center p-2 mt-4 flex gap-[25px] items-center  max-sm:flex-col'>
            {/* previous button */}
            <button onClick={prevPage} className='bg-blue-400 p-2 text-white cursor-pointer'>prev</button>
            <div className="flex gap-5">
                {Array.from({ length: totalPages }, (_, index) => index + 1).map(page => {

                    return (
                        <button
                            onClick={() => setCurrentPage(page)}
                            disabled={currentPage === page}
                            className='cursor-pointer font-bold border-2 p-1 px-2 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed hover:border-green-400' key={page}>
                            {page}
                        </button>
                    )

                })

                }

            </div>
            {/* next button */}
            <button onClick={nextPage} className='bg-blue-400 p-2 text-white cursor-pointer'>next</button>
        </div>
    )
}

export default Pagination
