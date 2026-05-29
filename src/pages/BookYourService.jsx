import React from "react";
import { data, useLocation } from "react-router";
import { useState } from "react";

function BookYourService({ plansContent }) {
  const [Data, setData] = useState({
    Name: "",
    Email: "",
    Cellfhone: "",
    Address_Home: "",
    Options_service: "",
  });

  const location = useLocation();

  const TypePlan = location.state?.plan;

  const HandleDataChange = (event) => {
    const { name, value } = event.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const MessageToWhatsapp = `Hola soy ${Data.Name}
 solicito un servicio de ${Data.Options_service}

 estos son mis datos:
 Email: ${Data.Email}
 Numero Telefonico: ${Data.Cellfhone}
 Direccion: ${Data.Address_Home}`;

  const MessageDetailed = `Hola soy ${Data.Name}
 estos son los detalles del servicio que necesito ${Data.Options_service}

 estos son mis datos:
 Email: ${Data.Email}
 Numero Telefonico: ${Data.Cellfhone}
 Direccion: ${Data.Address_Home}`;

  const EncodeText = encodeURIComponent(MessageToWhatsapp);
  const EncodeTextDetailed = encodeURIComponent(MessageDetailed);

  function HandleSubmitChange() {
    // Validar que todos los campos estén completos
    if (
      !Data.Name.trim() ||
      !Data.Email.trim() ||
      !Data.Cellfhone.trim() ||
      !Data.Address_Home.trim() ||
      !Data.Options_service.trim()
    ) {
      alert("Los campos están vacíos, por favor complételos");
      return;
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(Data.Email)) {
      alert("Email incorrecto, por favor verifique el campo");
      return;
    }

    // Validar que el teléfono tenga al menos 10 dígitos
    if (Data.Cellfhone.trim().length < 10) {
      alert(
        "Número inválido, por favor verifíquelo. Debe tener al menos 10 dígitos",
      );
      return;
    }

    // Si todas las validaciones pasaron, enviar a WhatsApp
    if (TypePlan === "Básico") {
      window.open(`https://wa.me/573197755386?text=${EncodeText}`);
    } else {
      window.open(`https://wa.me/573197755386?text=${EncodeTextDetailed}`);
    }
  }

  return (
    <div className="BookserviceContent">
      {TypePlan === "Básico" ? (
        <div>
          <h2 className="PlansType">Agenda tu servicio básico</h2>
          <div className="FormBookService">
            <input
              value={Data.Name}
              onChange={HandleDataChange}
              className="inputbookservice"
              name="Name"
              type="text"
              placeholder="Nombre"
            />
            <input
              value={Data.Email}
              onChange={HandleDataChange}
              className="inputbookservice"
              name="Email"
              type="email"
              placeholder="Correo Electronico"
            />
            <input
              value={Data.Cellfhone}
              onChange={HandleDataChange}
              className="inputbookservice"
              name="Cellfhone"
              type="number"
              placeholder="Numero telefonico"
            />
            <input
              value={Data.Address_Home}
              onChange={HandleDataChange}
              className="inputbookservice"
              name="Address_Home"
              type="text"
              placeholder="Direccion Del lugar"
            />
            <select
              value={Data.Options_service}
              onChange={HandleDataChange}
              name="Options_service"
              id="selectbookservice"
            >
              <option value="" disabled>
                Seleccione el tipo de servicio requerido
              </option>
              <option value="Cambio de cerradura">
                Cambio de cerradura(individual)
              </option>
              <option value="Cambio y postura de bisagra">
                Cambio y postura de bisagras
              </option>
              <option value="Mantenimiento de la ruedas del porton">
                Mantenimiento de la ruedas del porton
              </option>
              <option value="Mantenimiento de portones de esteras">
                Mantenimiento de portones de esteras(enrollables)
              </option>
            </select>
            <button
              onClick={HandleSubmitChange}
              className="ButtonsubmitService"
            >
              Enviar
            </button>
          </div>
        </div>
      ) : (
        <div>
          <h2 className="PlansType">Agenda tu servicio Personalizado</h2>
          <div className="FormBookService">
            <input
              value={Data.Name}
              onChange={HandleDataChange}
              className="inputbookservice"
              name="Name"
              type="text"
              placeholder="Nombre"
            />
            <input
              value={Data.Email}
              onChange={HandleDataChange}
              className="inputbookservice"
              name="Email"
              type="email"
              placeholder="Correo Electronico"
            />
            <input
              value={Data.Cellfhone}
              onChange={HandleDataChange}
              className="inputbookservice"
              name="Cellfhone"
              type="number"
              placeholder="Numero telefonico"
            />
            <input
              value={Data.Address_Home}
              onChange={HandleDataChange}
              className="inputbookservice"
              name="Address_Home"
              type="text"
              placeholder="Direccion Del lugar"
            />
            <textarea
              value={Data.Options_service}
              name="Options_service"
              onChange={HandleDataChange}
              id="inputdescriptionbook"
              placeholder="Descripcion del servicio que necesita"
            ></textarea>
            <button onClick={HandleSubmitChange} className="ButtonsubmitService">Enviar</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookYourService;
