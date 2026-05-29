import React from "react";
import { Link } from "react-router";
import "../App.css";

function ServiceAndPlans() {
  const plansContent = [
    {
      type: "Básico",
      ListOfService1: "✓ cambio de cerradura(individual)",
      ListOfService2: "✓ cambio de bisagras para puerta metalicas",
      ListOfService3: "✓ Mantenimineto basico de ruedas para porton",
      ListOfService4: "✓ Mantenimiento de porton de esteras",
      price: "$50.000",
    },
    {
      type: "Personalizado",
      ListOfService1: "✓ Reparaciones detalladas y proyectos de alta complejidad",
      ListOfService2: "✓ Fabricación exacta y diseño a la medida",
      ListOfService3: "✓ Modificaciones personalizadas (medidas, acabados, colores y más)",
      ListOfService4: null,
      price: "$50.000",
    },
  ];

  return (
    <div>
      <h2 className="TitlePlans">Planes y Servicios</h2>
      <div className="plans">
        {plansContent.map((plan, index) => {
          const services = [
            plan.ListOfService1,
            plan.ListOfService2,
            plan.ListOfService3,
            plan.ListOfService4,
          ].filter(Boolean);

          return (
            <div key={plan.type || index} className="plan-card">
              <div>
                <h2 className="PlansType">{plan.type}</h2>
                <p className="typeofwork">{plan.type === "Básico" ? "(Mano de obra)":"(A todo costo)"}</p>
              </div>
              
              <ul>
                {services.map((service, serviceIndex) => (
                  <li className="Listservice" key={serviceIndex}>
                    {service}
                  </li>
                ))}
              </ul>
              <div>
                <p className="plan-price">{plan.type === "Básico" ? "$50,000": ""}</p>
               <p className="InfoPrice">{plan.type === "Básico" ? "(En adelante)": ""}</p>
              </div>
              <Link  className="LinkBookService" to="/bookyourservice" state={{plan: plan.type}} >
               <button className="Button_choose_plans">
                  {plan.type === "Básico" ? "ELEGIR SERVICIO":"CONTACTANOS"}
                </button>
             </Link>   
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ServiceAndPlans;
