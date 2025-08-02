import { useRef, useState } from "react";
import { preview, removeImage, upload } from "../../assets";

const AddMedia = () => {
    const [uploadedImages, setUploadedImages] = useState({
        img1: null,
        img2: null,
        img3: null,
    });
    const [uploadVideo, setUploadVideo] = useState({ video: null });
    const fileRef = useRef(null);
    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        const reader = new FileReader();
        reader.onloadend = () => {
            setUploadedImages((prev) => ({
                ...prev,
                [event.target.name]: reader.result,
            }));
        };
        reader.readAsDataURL(file);
    };
    const removeUploadedImage = (index) => {
        fileRef.current = "";
        setUploadedImages((prev) => ({ ...prev, [`img${index}`]: null }));
    };
    return (
        <div>
            <h1 className="font-josefin text-xl">ADD MEDIA:</h1>
            <div className="flex justify-between w-[70%] items-center">
                <h1>Add Images</h1>
                <span className="text-gray-400 text-sm">
                    You can add upto 3 images
                </span>
            </div>
            <hr className="w-[70%] h-[2px] rounded-tr-full border-0 bg-gray-700" />
            <div className="flex justify-center w-[80%] my-8 gap-4 items-start">
                {Object.values(uploadedImages).map((img, index) => (
                    <>
                        {img ? (
                            <>
                                <img
                                    src={img}
                                    alt=""
                                    className="rounded-lg object-cover w-[270px] h-[200px]"
                                />
                                <div className="relative">
                                    <div className=" hover:bg-[rgba(0,0,0,0.7)] duration-500 right-4 text-white absolute w-[270px] h-[200px] rounded-lg z-20 flex group items-center">
                                        <label
                                            htmlFor={`media${index + 1}`}
                                            className="h-full w-1/2 justify-center items-center cursor-pointer hover:opacity-100 opacity-50 rounded-r-lg hidden group-hover:flex font-bold"
                                            title="Change the image"
                                        >
                                            <img
                                                src={upload}
                                                alt=""
                                                className="h-20"
                                            />
                                        </label>
                                        <hr className="border-0 rounded-full w-1 h-[70%] hidden group-hover:block bg-white opacity-50" />
                                        <div
                                            className="h-full w-1/2 justify-center group items-center hover:opacity-100 opacity-50 rounded-r-lg flex cursor-pointer"
                                            title="Preview the image"
                                        >
                                            <img
                                                src={preview}
                                                alt="uploadedImage"
                                                className="h-10 hidden group-hover:block"
                                            />
                                        </div>
                                        <img
                                            src={removeImage}
                                            className="hover:opacity-100 hidden group-hover:block opacity-50 h-7 absolute right-3 top-3 cursor-pointer"
                                            onClick={() =>
                                                removeUploadedImage(index + 1)
                                            }
                                            title="Remove the image"
                                        />
                                    </div>
                                </div>
                            </>
                        ) : (
                            <label
                                htmlFor={`media${index + 1}`}
                                className="bg-neutral-50 flex justify-center py-10 w-[250px] flex-col items-center rounded-lg shadow-lg hover:text-indigo-400 hover:bg-gray-100 cursor-pointer border-1 border-gray-200"
                            >
                                <img
                                    src={upload}
                                    alt=""
                                    className="h-20 invert-50"
                                />
                                <span className="text-gray-400">Add Image</span>
                            </label>
                        )}
                        <input
                            type="file"
                            name={`img${index + 1}`}
                            id={`media${index + 1}`}
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageUpload}
                            ref={fileRef}
                        />
                    </>
                ))}
            </div>
            <div className="flex justify-between w-[70%] items-center">
                <h1>Add Video</h1>
                <span className="text-gray-400 text-sm">
                    You can add only 1 video
                </span>
            </div>
            <hr className="w-[70%] h-[2px] rounded-tr-full border-0 bg-gray-700" />
            <div className="flex justify-center w-[80%] my-8 gap-4 items-start">
                {uploadVideo.video ? (
                    <>
                        <img
                            src={null}
                            alt=""
                            className="rounded-lg object-cover w-[270px] h-[200px]"
                        />
                        <div className="relative">
                            <div className=" hover:bg-[rgba(0,0,0,0.7)] duration-500 right-4 text-white absolute w-[270px] h-[200px] rounded-lg z-20 flex group items-center">
                                <label
                                    htmlFor="video"
                                    className="h-full w-1/2 justify-center items-center cursor-pointer hover:opacity-100 opacity-50 rounded-r-lg hidden group-hover:flex font-bold"
                                    title="Change the image"
                                >
                                    <img src={upload} alt="" className="h-20" />
                                </label>
                                <hr className="border-0 rounded-full w-1 h-[70%] hidden group-hover:block bg-white opacity-50" />
                                <div
                                    className="h-full w-1/2 justify-center group items-center hover:opacity-100 opacity-50 rounded-r-lg flex cursor-pointer"
                                    title="Preview the image"
                                >
                                    <img
                                        src={preview}
                                        alt="uploadedImage"
                                        className="h-10 hidden group-hover:block"
                                    />
                                </div>
                                <img
                                    src={removeImage}
                                    className="hover:opacity-100 hidden group-hover:block opacity-50 h-7 absolute right-3 top-3 cursor-pointer"
                                    onClick={
                                        () => console.log("dl")
                                        // removeUploadedImage(index + 1)
                                    }
                                    title="Remove the image"
                                />
                            </div>
                        </div>
                    </>
                ) : (
                    <label
                        htmlFor="video"
                        className="bg-neutral-50 flex justify-center py-10 w-[250px] flex-col items-center rounded-lg shadow-lg hover:text-indigo-400 hover:bg-gray-100 cursor-pointer border-1 border-gray-200"
                    >
                        <img src={upload} alt="" className="h-20 invert-50" />
                        <span className="text-gray-400">Add Video</span>
                    </label>
                )}
                <input
                    type="file"
                    name="video"
                    id="video"
                    accept="video/*"
                    className="hidden"
                    onChange={handleImageUpload}
                    ref={fileRef}
                />
            </div>
        </div>
    );
};

export default AddMedia;
