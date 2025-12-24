import React from "react";
import type { Service } from "../types";


interface ServiceCardProps {
  service: Service;
  onAdd: (service: Service) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onAdd }) => {
  const handleAdd = () => {
    onAdd(service);
  };

  return (
    <div className="service-card">
      <div className="service-info">
        <h3 className="service-name">{service.name}</h3>
        <p className="service-description">{service.description}</p>
        <div className="service-category">{service.category}</div>
      </div>
      <div className="service-actions">
        <div className="service-price">
          {service.price.toLocaleString("ru-RU")} ₽
        </div>
        <button
          className="add-button"
          onClick={handleAdd}
          aria-label={`Добавить ${service.name}`}
        >
          Добавить
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
