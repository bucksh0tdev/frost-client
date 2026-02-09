const Loader = () => {
    return (
        <div style={{
            background: "radial-gradient(#0d1d31 40%, #0c0d13 100%)",
            backgroundAttachment: "fixed",
            zIndex: 2000000001
        }} className={"fixed top-0 left-0 right-0 bottom-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center"}>
            <style jsx global>{`
                body {
                    overflow: hidden;
                }
            `}</style>
            <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12 mb-4"></div>
            <h2 className="text-center text-white text-xl font-semibold">Yükleniyor...</h2>
            <p style={{ fontSize: "12px" }} className="w-1/3 text-center text-white">Sistem Hazırlanıyor..</p>
        </div>
    )
};

export default Loader;