// "use client"

// import React from "react";
// import Container from "./Container";
// import Logo from "./Logo";
// import HeaderMenu from "./HeaderMenu";
// import SearchBar from "./SearchBar";
// import CartIcon from "./CartIcon";
// import FavouriteButton from "./FavouriteButton";
// import SignIn from "./SignIn";
// import MobileMenu from "./MobileMenu";
// import { currentUser } from "@clerk/nextjs/server";
// import { ClerkLoaded } from "@clerk/nextjs";
// import { SignedIn, UserButton } from "@clerk/clerk-react";

// const Header = async () => {
//   const user = await currentUser();
//   console.log(user, "user");

//   return (
//     <header className="bg-white py-5 border-b border-b-black/50">
//       <Container className="flex items-center justify-between text-lightColor">
//         {/* logo */}
//         <div className="w-auto md:w-1/3 flex items-center gap-2.5 justify-start  md:gap-0">
//           <MobileMenu />
//           <Logo />
//         </div>
//         {/* NavButton */}
//         <HeaderMenu />

//         {/* NavAdmin */}
//         <div className="w-auto md:w-1/3 flex items-center justify-end gap-5">
//           <SearchBar />
//           <CartIcon />
//           <FavouriteButton />
//           <ClerkLoaded>
//             <SignedIn>
//               <UserButton />
//             </SignedIn>
//             {!user && <SignIn />}
//           </ClerkLoaded>
//         </div>
//       </Container>
//     </header>
//   );
// };

// export default Header;


"use client";

import React from "react";
import Container from "./Container";
import Logo from "./Logo";
import HeaderMenu from "./HeaderMenu";
import SearchBar from "./SearchBar";
import CartIcon from "./CartIcon";
import FavouriteButton from "./FavouriteButton";
import SignIn from "./SignIn";
import MobileMenu from "./MobileMenu";
import { useUser, SignedIn, UserButton } from "@clerk/nextjs";

const Header = () => {
  const { user } = useUser();
  console.log(user, "user");

  return (
    <header className="bg-white py-5 ">
      <Container className="flex items-center justify-between text-lightColor">
        {/* logo */}
        <div className="w-auto md:w-1/3 flex items-center gap-2.5 justify-start  md:gap-0">
          <MobileMenu />
          <Logo />
        </div>
        {/* NavButton */}
        <HeaderMenu />

        {/* NavAdmin */}
        <div className="w-auto md:w-1/3 flex items-center justify-end gap-5">
          <SearchBar />
          <CartIcon />
          <FavouriteButton />
          <SignedIn>
            <UserButton />
          </SignedIn>
          {!user && <SignIn />}
        </div>
      </Container>
    </header>
  );
};

export default Header;