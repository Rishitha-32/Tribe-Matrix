import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function KnowYourRights() {
  const location = useLocation();
  const navigate = useNavigate();
  const language = location.state?.language || "English";

  const texts = {
    English: {
      title: "Tribal Rights — Constitutional Articles & Legal Sections",
      rights: [
        {
          title: "Article 15(4)",
          desc: "Special provisions for advancement of socially and educationally backward classes, including Scheduled Tribes."
        },
        {
          title: "Article 46",
          desc: "The State shall promote the educational and economic interests of Scheduled Castes and Scheduled Tribes and protect them from social injustice and exploitation."
        },
        {
          title: "Article 164(1)",
          desc: "Appointment of a Minister in charge of tribal welfare in states having Scheduled Areas."
        },
        {
          title: "Article 275(1)",
          desc: "Grants by the President for promoting welfare of Scheduled Tribes in states."
        },
        {
          title: "Article 338A",
          desc: "Establishment of National Commission for Scheduled Tribes."
        },
        {
          title: "Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006",
          desc: "Section 3(1) – Grants title rights to forest land for habitation and self-cultivation.\nSection 3(1)(b) – Recognition of rights to use forest produce.\nSection 4 – Procedure for filing claims for forest rights.\nSection 5 – Powers of Gram Sabha to manage forest resources."
        },
        {
          title: "Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act, 1989",
          desc: "Section 3 – Lists offences against SC/ST communities.\nSection 18 – Special courts for speedy trial of offences.\nSection 19 – Duties of State Governments to prevent atrocities."
        },
      ],
      back: "Back",
    },
    Telugu: {
      title: "ట్రైబల్ హక్కులు — రాజ్యాంగ ఆర్టికల్స్ & చట్టాల సెక్షన్లు",
      rights: [
        {
          title: "ఆర్టికల్ 15(4)",
          desc: "సమాజంలో మరియు విద్యలో వెనుకబడిన వర్గాల (Scheduled Tribes సహా) అభివృద్ధికి ప్రత్యేక సౌకర్యాలు."
        },
        {
          title: "ఆర్టికల్ 46",
          desc: "రాష్ట్రం Scheduled Castes మరియు Scheduled Tribes యొక్క విద్య మరియు ఆర్థిక హక్కులను ప్రోత్సహించి, సామాజిక అన్యాయం మరియు దుర్వినియోగం నుండి రక్షిస్తుంది."
        },
        {
          title: "ఆర్టికల్ 164(1)",
          desc: "Scheduled Areas ఉన్న రాష్ట్రాల్లో Tribal Welfare కోసం ఒక మంత్రి నియామకం."
        },
        {
          title: "ఆర్టికల్ 275(1)",
          desc: "రాష్ట్రాలలో Scheduled Tribes సంక్షేమం కోసం రాష్టపతి ప్రదానం చేసే గ్రాంట్లు."
        },
        {
          title: "ఆర్టికల్ 338A",
          desc: "Scheduled Tribes కోసం జాతీయ కమిషన్ ఏర్పాటు."
        },
        {
          title: "Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006",
          desc: "సెక్షన్ 3(1) – నివాసం మరియు స్వీయ వ్యవసాయానికి అడవి భూమి పై హక్కులు.\nసెక్షన్ 3(1)(b) – అడవి ఉత్పత్తులను ఉపయోగించడానికి హక్కు.\nసెక్షన్ 4 – అడవి హక్కుల కోసం దావాల ఫైల్ చేసే ప్రక్రియ.\nసెక్షన్ 5 – అడవి వనరులను నిర్వహించడానికి గ్రామ సభకు అధికారాలు."
        },
        {
          title: "Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act, 1989",
          desc: "సెక్షన్ 3 – SC/ST సముదాయాలపై నేరాల జాబితా.\nసెక్షన్ 18 – నేరాల వేగవంతమైన విచారణకు ప్రత్యేక కోర్టులు.\nసెక్షన్ 19 – దాడులను నివారించడానికి రాష్ట్ర ప్రభుత్వాల విధులు."
        },
      ],
      back: "వాపసు",
    },
  };

  const t = texts[language];
  const [selectedRight, setSelectedRight] = useState(null);
  const [search, setSearch] = useState("");

  const filteredRights = t.rights.filter(
    (right) =>
      right.title.toLowerCase().includes(search.toLowerCase()) ||
      right.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">{t.title}</h1>
        <button
          className="bg-blue-300 hover:bg-blue-400 text-white px-4 py-2 rounded-lg shadow"
          onClick={() => navigate("/home", { state: { language } })}
        >
          {t.back}
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search rights..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
      </div>

      {/* Rights Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRights.map((right, idx) => (
          <div
            key={idx}
            className="p-6 bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 cursor-pointer"
            onClick={() =>
              setSelectedRight(selectedRight === idx ? null : idx)
            }
          >
            <h2 className="text-xl font-semibold mb-2 text-blue-900">{right.title}</h2>
            {selectedRight === idx && (
              <p className="text-gray-700 mt-2 whitespace-pre-line">
                {right.desc}
              </p>
            )}
          </div>
        ))}

        {filteredRights.length === 0 && (
          <p className="text-gray-500 col-span-full text-center mt-6">
            No rights found for your search.
          </p>
        )}
      </div>
    </div>
  );
}
