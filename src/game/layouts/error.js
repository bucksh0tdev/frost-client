const Error = () => {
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
            <div style={{ fontSize: "80px" }} className="mb-4">⚠️</div>
            <h2 className="text-center text-white text-xl font-semibold">Bağlantı Kaybedildi</h2>
            <p style={{ fontSize: "12px" }} className="w-1/3 text-center text-white">Teknik Bir Arıza Sebebiyle Hata Oluştu!</p>
            <span onClick={() => window && window?.location && typeof window?.location?.reload == "function" && window.location.reload()} className="cursor-pointer mt-5 text-[khaki]">Yeniden Bağlan</span>
        </div>
    )
};

export default Error;