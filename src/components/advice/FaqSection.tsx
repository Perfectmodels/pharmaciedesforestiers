
const FaqSection = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Questions fréquentes</h3>
      
      <div className="space-y-4">
        <details className="group">
          <summary className="font-medium cursor-pointer">
            Quels sont les médicaments pour le rhume sans ordonnance ?
          </summary>
          <p className="mt-2 text-gray-600">
            Plusieurs médicaments sont disponibles sans ordonnance pour soulager les symptômes du rhume, comme les décongestionnants, les antihistaminiques, et les analgésiques. Consultez toujours un pharmacien avant de les prendre.
          </p>
        </details>
        
        <details className="group">
          <summary className="font-medium cursor-pointer">
            Comment soulager naturellement un mal de gorge ?
          </summary>
          <p className="mt-2 text-gray-600">
            Les gargarismes à l'eau salée, le miel avec du citron, et les infusions de thym ou de sauge peuvent aider à soulager un mal de gorge. Buvez beaucoup d'eau et reposez votre voix.
          </p>
        </details>
        
        <details className="group">
          <summary className="font-medium cursor-pointer">
            Puis-je prendre des antibiotiques sans ordonnance ?
          </summary>
          <p className="mt-2 text-gray-600">
            Non, les antibiotiques sont des médicaments délivrés uniquement sur ordonnance médicale. Ils agissent contre les infections bactériennes et non virales, et leur mauvaise utilisation peut entraîner des résistances.
          </p>
        </details>
      </div>
    </div>
  );
};

export default FaqSection;
