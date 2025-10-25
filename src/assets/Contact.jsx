let Contact = () => {
  return (
    <div className="w-full h-screen  flex items-center justify-center">
      <div className="bg-gray-200 flex flex-col items-center justify-center w-[400px] h-[460px] rounded-[20px]">
        <h1 className="font-bold text-[29px] ">Contact Info</h1>
        <p className="text-[13px] pb-10 ">
          These info are related to the coder whom made this project
        </p>
        <div className="pt-10 gap-4 flex flex-col items-center justify-center">
          <a href="https://github.com/Eybet" target="_blank">
            <div className="bg-[#5433EB] text-white w-[290px] rounded-sm cursor-pointer h-[49px] flex items-center justify-center font-semibold">
              <span>Github</span>
            </div>
          </a>
          <a href="https://discord.com/users/eybet" target="_blank">
            <div className="bg-[#5433EB] text-white w-[290px] rounded-sm cursor-pointer h-[49px] flex items-center justify-center font-semibold">
              <span>Discord</span>
            </div>
          </a>
          <a href="https://t.me/ItsEybet" target="_blank">
            <div className="bg-[#5433EB] text-white w-[290px] rounded-sm cursor-pointer h-[49px] flex items-center justify-center font-semibold">
              <span>Telegram</span>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
