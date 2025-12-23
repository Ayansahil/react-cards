import React from "react";
import Card from "./components/Card.jsx";

const App = () => {
  const users = [
    {
      fullName: "Tony Stark",
      title: "Genius Billionaire Inventor",
      profile:
        "https://i.pinimg.com/736x/53/1b/06/531b063d4ddcd565378ed92e5a20d237.jpg",
      coverImage: "https://i.pinimg.com/1200x/f3/a3/d6/f3a3d6d609ab23231fff5469c31f0f19.jpg",
      likesCount: 98234,
      postCount: 342,
      viewsCount: 1245000,
      followed: true,
    },
    {
      fullName: "Bruce Wayne",
      title: "Dark Knight of Gotham",
      profile:
        "https://upload.wikimedia.org/wikipedia/en/1/17/Batman-BenAffleck.jpg",
      coverImage: "https://i.pinimg.com/736x/fd/e6/73/fde673fd1ab6b4951cfaa418b378a110.jpg",
      likesCount: 87412,
      postCount: 290,
      viewsCount: 998000,
      followed: false,
    },
    {
      fullName: "Peter Parker",
      title: "Friendly Neighborhood Spider-Man",
      profile: "https://wallpapercave.com/wp/wp4329833.jpg",
      coverImage: "https://i.pinimg.com/736x/ce/35/8e/ce358e20a7202895b379f0722f59e672.jpg",
      likesCount: 123456,
      postCount: 410,
      viewsCount: 1542000,
      followed: true,
    },
    {
      fullName: "Thor Odinson",
      title: "God of Thunder",
      profile:
        "https://i.pinimg.com/1200x/46/8a/58/468a58fa2fc5b78e1d0bcfdf8464430c.jpg",
      coverImage: "https://i.pinimg.com/1200x/0b/ba/38/0bba38b7acedd9ac0f9698062f9deff3.jpg",
      likesCount: 76543,
      postCount: 215,
      viewsCount: 845000,
      followed: true,
    },
    {
      fullName: "Diana Prince",
      title: "Amazon Warrior Princess",
      profile:
        "https://i.pinimg.com/736x/eb/94/b0/eb94b029afc09c5329eeba1b525e0093.jpg",
      coverImage: "https://i.pinimg.com/736x/35/20/2d/35202db0c807308fe3705664b2d69445.jpg",
      likesCount: 90567,
      postCount: 260,
      viewsCount: 1023000,
      followed: false,
    },
    {
      fullName: "Steve Rogers",
      title: "Super Soldier",
      profile:
        "https://i.pinimg.com/736x/e6/e1/a5/e6e1a5028b893cd6a757a7e4bdd00ede.jpg",
      coverImage: "https://i.pinimg.com/1200x/fe/ac/fd/feacfd18e5012d4d671ee36e0f963b7f.jpg",
      likesCount: 68890,
      postCount: 198,
      viewsCount: 730000,
      followed: true,
    },
    {
      fullName: "Clark Kent",
      title: "Man of Steel",
      profile:
        "https://upload.wikimedia.org/wikipedia/en/3/35/Supermanflying.png",
      coverImage: "https://i.pinimg.com/736x/3f/96/e7/3f96e720b8e62f26a5a5ee992dee6ea2.jpg",
      likesCount: 110234,
      postCount: 380,
      viewsCount: 1620000,
      followed: true,
    },
    {
      fullName: "Natasha Romanoff",
      title: "Master Spy Assassin",
      profile:
        "https://i.pinimg.com/736x/e6/82/62/e68262f77b84849134d21c7470e7f2e7.jpg",
      coverImage: "https://i.pinimg.com/736x/89/10/45/8910457798573dcd9ddfb3f70901defe.jpg",
      likesCount: 59234,
      postCount: 175,
      viewsCount: 640000,
      followed: false,
    },
    {
      fullName: "T'Challa",
      title: "King of Wakanda",
      profile:
        "https://upload.wikimedia.org/wikipedia/en/9/9f/Black_Panther_OS_Vol_1_2.png",
      coverImage: "https://i.pinimg.com/736x/41/59/53/4159531c05a02ab53b181bf99445c4fd.jpg",
      likesCount: 84567,
      postCount: 240,
      viewsCount: 890000,
      followed: true,
    },
    {
      fullName: "Wanda Maximoff",
      title: "Scarlet Witch",
      profile:
        "https://i.pinimg.com/736x/d8/a7/93/d8a793f9c0a0bb4fb77918a465e41a3d.jpg",
      coverImage: "https://i.pinimg.com/736x/71/8d/e7/718de72fcee3ebe7550cba5c79a8bb30.jpg",
      likesCount: 132890,
      postCount: 460,
      viewsCount: 1750000,
      followed: false,
    },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-6 p-8 min-h-screen bg-dark-100">
      {users.map(function (elem, index) {
        return <Card user={elem} key={index}/>;
      })}
    </div>
  );
};

export default App;
