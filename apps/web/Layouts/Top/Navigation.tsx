import UserProfile from "./UserProfile";
const Navigation = () => {
  return (
    <div className=" w-full p-3 bg-transparent backdrop-blur-xl border-b border-border-100">
      <div className="flex justify-between items-center px-6 py-2">
        <div>
          <span className="flex items-center justify-center text-text-dark-900 font-bold cursor-pointer">
            Morph{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-800 via-brand-600 to-brand-500">
              Skill
            </span>
          </span>
        </div>
        {/* user Profile */}
        <div>
          <UserProfile />
        </div>
      </div>
    </div>
  );
};

export default Navigation;
