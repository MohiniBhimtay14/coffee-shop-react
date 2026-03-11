function Menu() {

  const items = [
    {name:"Espresso",price:"$3"},
    {name:"Cappuccino",price:"$4"},
    {name:"Latte",price:"$5"},
    {name:"Mocha",price:"$6"}
  ];

  return (
    <section id="menu" className="menu">

      <h2>Our Menu</h2>

      <div className="menu-container">

        {items.map((item,index)=>(
          <div className="menu-card" key={index}>
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Menu;