import React from "react";
import { useNavigate } from "react-router-dom";

const Info = () => {
  const navigate = useNavigate();
  return (
    <main className="p-4">
      <section>
        <h3 className="font-display text-4xl mb-2">Karan Fartyal</h3>
        <p className="">linktree/karanfartyal</p>
      </section>

      <section className="mt-14">
        <div className="grid grid-cols-2 gap-4">
          <div onClick={() => navigate("/admin/links")} className="bg-yellow-200 p-4 h-120 rounded-4xl">
            edit your profile
          </div>
          <div className="bg-red-200 p-4 h-120 rounded-4xl">
            more features coming soon
          </div>
        </div>
      </section>
    </main>
  );
};

export default Info;
