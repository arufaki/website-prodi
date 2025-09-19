import Modal from "./Modal";

const FormModal = ({
    onSubmit,
    title,
    children,
    disabled,
    isModalOpen,
    setIsModalOpen,
    modalStyle,
}) => {
    const handleClose = () => {
        setIsModalOpen(false);
        window.location.reload();
    };
    return (
        <Modal
            isModalOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            modalStyle={modalStyle || "max-w-2xl"}
        >
            <h2 className="text-xl font-bold mb-4">{title}</h2>
            <form onSubmit={onSubmit}>
                {children}

                <div className="flex justify-end mt-4">
                    <span
                        type="button"
                        onClick={handleClose}
                        className="text-white bg-red-700 hover:bg-red-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 focus:outline-none mt-3 cursor-pointer w-full text-center"
                    >
                        Batal
                    </span>
                    <button
                        type="submit"
                        disabled={disabled}
                        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 focus:outline-none mt-3 cursor-pointer w-full"
                    >
                        {disabled ? "Memproses..." : "Simpan"}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default FormModal;
