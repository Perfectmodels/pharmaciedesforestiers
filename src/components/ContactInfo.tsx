
import React from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

const ContactInfo = () => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-6 text-pharmacy-dark-green">Informations de Contact</h3>
      
      <div className="space-y-6">
        <div className="flex">
          <div className="flex-shrink-0 h-12 w-12 bg-pharmacy-green/10 rounded-full flex items-center justify-center mr-4">
            <MapPin className="text-pharmacy-green" size={24} />
          </div>
          <div>
            <h4 className="font-semibold text-pharmacy-dark mb-1">Adresse</h4>
            <p className="text-gray-600">Avenue des Forestiers, Libreville, Gabon</p>
          </div>
        </div>
        
        <div className="flex">
          <div className="flex-shrink-0 h-12 w-12 bg-pharmacy-green/10 rounded-full flex items-center justify-center mr-4">
            <Phone className="text-pharmacy-green" size={24} />
          </div>
          <div>
            <h4 className="font-semibold text-pharmacy-dark mb-1">Téléphone</h4>
            <p className="text-gray-600">+241 71 12 34 56</p>
          </div>
        </div>
        
        <div className="flex">
          <div className="flex-shrink-0 h-12 w-12 bg-pharmacy-green/10 rounded-full flex items-center justify-center mr-4">
            <Mail className="text-pharmacy-green" size={24} />
          </div>
          <div>
            <h4 className="font-semibold text-pharmacy-dark mb-1">Email</h4>
            <p className="text-gray-600">contact@pharmacieforestier.ga</p>
          </div>
        </div>
        
        <div className="flex">
          <div className="flex-shrink-0 h-12 w-12 bg-pharmacy-green/10 rounded-full flex items-center justify-center mr-4">
            <Clock className="text-pharmacy-green" size={24} />
          </div>
          <div>
            <h4 className="font-semibold text-pharmacy-dark mb-1">Heures d'Ouverture</h4>
            <p className="text-gray-600">Lundi - Vendredi: 8h00 - 20h00</p>
            <p className="text-gray-600">Samedi: 9h00 - 19h00</p>
            <p className="text-gray-600">Dimanche: 10h00 - 16h00</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
