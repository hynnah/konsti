// ============================================================
//  PASTE YOUR GEMINI API KEY HERE
// ============================================================
const API_KEY = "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";

// ============================================================
//  1987 PHILIPPINE CONSTITUTION (full text from PDF)
// ============================================================
const CONSTITUTION_TEXT = `
THE 1987 CONSTITUTION OF THE REPUBLIC OF THE PHILIPPINES

PREAMBLE
We, the sovereign Filipino people, imploring the aid of Almighty God, in order to build a just and humane society, and establish a Government that shall embody our ideals and aspirations, promote the common good, conserve and develop our patrimony, and secure to ourselves and our posterity, the blessings of independence and democracy under the rule of law and a regime of truth, justice, freedom, love, equality, and peace, do ordain and promulgate this Constitution.

ARTICLE I - NATIONAL TERRITORY
The national territory comprises the Philippine archipelago, with all the islands and waters embraced therein, and all other territories over which the Philippines has sovereignty or jurisdiction, consisting of its terrestrial, fluvial and aerial domains, including its territorial sea, the seabed, the subsoil, the insular shelves, and other submarine areas. The waters around, between, and connecting the islands of the archipelago, regardless of their breadth and dimensions, form part of the internal waters of the Philippines.

ARTICLE II - DECLARATION OF PRINCIPLES AND STATE POLICIES
PRINCIPLES
Section 1. The Philippines is a democratic and republican State. Sovereignty resides in the people and all government authority emanates from them.
Section 2. The Philippines renounces war as an instrument of national policy, adopts the generally accepted principles of international law as part of the law of the land and adheres to the policy of peace, equality, justice, freedom, cooperation, and amity with all nations.
Section 3. Civilian authority is, at all times, supreme over the military. The Armed Forces of the Philippines is the protector of the people and the State. Its goal is to secure the sovereignty of the State and the integrity of the national territory.
Section 4. The prime duty of the Government is to serve and protect the people. The Government may call upon the people to defend the State and, in the fulfillment thereof, all citizens may be required, under conditions provided by law, to render personal, military or civil service.
Section 5. The maintenance of peace and order, the protection of life, liberty, and property, and promotion of the general welfare are essential for the enjoyment by all the people of the blessings of democracy.
Section 6. The separation of Church and State shall be inviolable.
STATE POLICIES
Section 7. The State shall pursue an independent foreign policy. In its relations with other states, the paramount consideration shall be national sovereignty, territorial integrity, national interest, and the right to self-determination.
Section 8. The Philippines, consistent with the national interest, adopts and pursues a policy of freedom from nuclear weapons in its territory.
Section 9. The State shall promote a just and dynamic social order that will ensure the prosperity and independence of the nation and free the people from poverty through policies that provide adequate social services, promote full employment, a rising standard of living, and an improved quality of life for all.
Section 10. The State shall promote social justice in all phases of national development.
Section 11. The State values the dignity of every human person and guarantees full respect for human rights.
Section 12. The State recognizes the sanctity of family life and shall protect and strengthen the family as a basic autonomous social institution. It shall equally protect the life of the mother and the life of the unborn from conception. The natural and primary right and duty of parents in the rearing of the youth for civic efficiency and the development of moral character shall receive the support of the Government.
Section 13. The State recognizes the vital role of the youth in nation-building and shall promote and protect their physical, moral, spiritual, intellectual, and social well-being. It shall inculcate in the youth patriotism and nationalism, and encourage their involvement in public and civic affairs.
Section 14. The State recognizes the role of women in nation-building, and shall ensure the fundamental equality before the law of women and men.
Section 15. The State shall protect and promote the right to health of the people and instill health consciousness among them.
Section 16. The State shall protect and advance the right of the people to a balanced and healthful ecology in accord with the rhythm and harmony of nature.
Section 17. The State shall give priority to education, science and technology, arts, culture, and sports to foster patriotism and nationalism, accelerate social progress, and promote total human liberation and development.
Section 18. The State affirms labor as a primary social economic force. It shall protect the rights of workers and promote their welfare.
Section 19. The State shall develop a self-reliant and independent national economy effectively controlled by Filipinos.
Section 20. The State recognizes the indispensable role of the private sector, encourages private enterprise, and provides incentives to needed investments.
Section 21. The State shall promote comprehensive rural development and agrarian reform.
Section 22. The State recognizes and promotes the rights of indigenous cultural communities within the framework of national unity and development.
Section 23. The State shall encourage non-governmental, community-based, or sectoral organizations that promote the welfare of the nation.
Section 24. The State recognizes the vital role of communication and information in nation-building.
Section 25. The State shall ensure the autonomy of local governments.
Section 26. The State shall guarantee equal access to opportunities for public service and prohibit political dynasties as may be defined by law.
Section 27. The State shall maintain honesty and integrity in the public service and take positive and effective measures against graft and corruption.
Section 28. Subject to reasonable conditions prescribed by law, the State adopts and implements a policy of full public disclosure of all its transactions involving public interest.

ARTICLE III - BILL OF RIGHTS
Section 1. No person shall be deprived of life, liberty, or property without due process of law, nor shall any person be denied the equal protection of the laws.
Section 2. The right of the people to be secure in their persons, houses, papers, and effects against unreasonable searches and seizures of whatever nature and for any purpose shall be inviolable, and no search warrant or warrant of arrest shall issue except upon probable cause to be determined personally by the judge after examination under oath or affirmation of the complainant and the witnesses he may produce, and particularly describing the place to be searched and the persons or things to be seized.
Section 3. (1) The privacy of communication and correspondence shall be inviolable except upon lawful order of the court, or when public safety or order requires otherwise, as prescribed by law. (2) Any evidence obtained in violation of this or the preceding section shall be inadmissible for any purpose in any proceeding.
Section 4. No law shall be passed abridging the freedom of speech, of expression, or of the press, or the right of the people peaceably to assemble and petition the government for redress of grievances.
Section 5. No law shall be made respecting an establishment of religion, or prohibiting the free exercise thereof. The free exercise and enjoyment of religious profession and worship, without discrimination or preference, shall forever be allowed. No religious test shall be required for the exercise of civil or political rights.
Section 6. The liberty of abode and of changing the same within the limits prescribed by law shall not be impaired except upon lawful order of the court. Neither shall the right to travel be impaired except in the interest of national security, public safety, or public health, as may be provided by law.
Section 7. The right of the people to information on matters of public concern shall be recognized. Access to official records, and to documents and papers pertaining to official acts, transactions, or decisions, as well as to government research data used as basis for policy development, shall be afforded the citizen, subject to such limitations as may be provided by law.
Section 8. The right of the people, including those employed in the public and private sectors, to form unions, associations, or societies for purposes not contrary to law shall not be abridged.
Section 9. Private property shall not be taken for public use without just compensation.
Section 10. No law impairing the obligation of contracts shall be passed.
Section 11. Free access to the courts and quasi-judicial bodies and adequate legal assistance shall not be denied to any person by reason of poverty.
Section 12. (1) Any person under investigation for the commission of an offense shall have the right to be informed of his right to remain silent and to have competent and independent counsel preferably of his own choice. If the person cannot afford the services of counsel, he must be provided with one. These rights cannot be waived except in writing and in the presence of counsel. (2) No torture, force, violence, threat, intimidation, or any other means which vitiate the free will shall be used against him. Secret detention places, solitary, incommunicado, or other similar forms of detention are prohibited. (3) Any confession or admission obtained in violation of this or Section 17 hereof shall be inadmissible in evidence against him. (4) The law shall provide for penal and civil sanctions for violations of this section as well as compensation to the rehabilitation of victims of torture or similar practices, and their families.
Section 13. All persons, except those charged with offenses punishable by reclusion perpetua when evidence of guilt is strong, shall, before conviction, be bailable by sufficient sureties, or be released on recognizance as may be provided by law. The right to bail shall not be impaired even when the privilege of the writ of habeas corpus is suspended. Excessive bail shall not be required.
Section 14. (1) No person shall be held to answer for a criminal offense without due process of law. (2) In all criminal prosecutions, the accused shall be presumed innocent until the contrary is proved, and shall enjoy the right to be heard by himself and counsel, to be informed of the nature and cause of the accusation against him, to have a speedy, impartial, and public trial, to meet the witnesses face to face, and to have compulsory process to secure the attendance of witnesses and the production of evidence in his behalf.
Section 15. The privilege of the writ of habeas corpus shall not be suspended except in cases of invasion or rebellion, when the public safety requires it.
Section 16. All persons shall have the right to a speedy disposition of their cases before all judicial, quasi-judicial, or administrative bodies.
Section 17. No person shall be compelled to be a witness against himself.
Section 18. (1) No person shall be detained solely by reason of his political beliefs and aspirations. (2) No involuntary servitude in any form shall exist except as a punishment for a crime whereof the party shall have been duly convicted.
Section 19. (1) Excessive fines shall not be imposed, nor cruel, degrading or inhuman punishment inflicted. Neither shall death penalty be imposed, unless, for compelling reasons involving heinous crimes, the Congress hereafter provides for it. Any death penalty already imposed shall be reduced to reclusion perpetua. (2) The employment of physical, psychological, or degrading punishment against any prisoner or detainee or the use of substandard or inadequate penal facilities under subhuman conditions shall be dealt with by law.
Section 20. No person shall be imprisoned for debt or non-payment of a poll tax.
Section 21. No person shall be twice put in jeopardy of punishment for the same offense. If an act is punished by a law and an ordinance, conviction or acquittal under either shall constitute a bar to another prosecution for the same act.
Section 22. No ex post facto law or bill of attainder shall be enacted.

ARTICLE IV - CITIZENSHIP
Section 1. The following are citizens of the Philippines: [1] Those who are citizens of the Philippines at the time of the adoption of this Constitution; [2] Those whose fathers or mothers are citizens of the Philippines; [3] Those born before January 17, 1973, of Filipino mothers, who elect Philippine citizenship upon reaching the age of majority; and [4] Those who are naturalized in accordance with law.
Section 2. Natural-born citizens are those who are citizens of the Philippines from birth without having to perform any act to acquire or perfect their Philippine citizenship. Those who elect Philippine citizenship in accordance with paragraph (3), Section 1 hereof shall be deemed natural-born citizens.
Section 3. Philippine citizenship may be lost or reacquired in the manner provided by law.
Section 4. Citizens of the Philippines who marry aliens shall retain their citizenship, unless by their act or omission, they are deemed, under the law, to have renounced it.
Section 5. Dual allegiance of citizens is inimical to the national interest and shall be dealt with by law.

ARTICLE V - SUFFRAGE
Section 1. Suffrage may be exercised by all citizens of the Philippines not otherwise disqualified by law, who are at least eighteen years of age, and who shall have resided in the Philippines for at least one year, and in the place wherein they propose to vote, for at least six months immediately preceding the election. No literacy, property, or other substantive requirement shall be imposed on the exercise of suffrage.
Section 2. The Congress shall provide a system for securing the secrecy and sanctity of the ballot as well as a system for absentee voting by qualified Filipinos abroad.

ARTICLE VI - THE LEGISLATIVE DEPARTMENT
Section 1. The legislative power shall be vested in the Congress of the Philippines which shall consist of a Senate and a House of Representatives, except to the extent reserved to the people by the provision on initiative and referendum.
Section 2. The Senate shall be composed of twenty-four Senators who shall be elected at large by the qualified voters of the Philippines, as may be provided by law.
Section 3. No person shall be a Senator unless he is a natural-born citizen of the Philippines and, on the day of the election, is at least thirty-five years of age, able to read and write, a registered voter, and a resident of the Philippines for not less than two years immediately preceding the day of the election.
Section 4. The term of office of the Senators shall be six years and shall commence, unless otherwise provided by law, at noon on the thirtieth day of June next following their election. No Senator shall serve for more than two consecutive terms.
Section 5. (1) The House of Representatives shall be composed of not more than two hundred and fifty members, unless otherwise fixed by law, who shall be elected from legislative districts apportioned among the provinces, cities, and the Metropolitan Manila area.
Section 6. No person shall be a Member of the House of Representatives unless he is a natural-born citizen of the Philippines and, on the day of the election, is at least twenty-five years of age, able to read and write, and a registered voter in the district in which he shall be elected, and a resident thereof for a period of not less than one year immediately preceding the day of the election.
Section 7. The Members of the House of Representatives shall be elected for a term of three years. No Member of the House of Representatives shall serve for more than three consecutive terms.
Section 16. (1) The Senate shall elect its President and the House of Representatives, its Speaker, by a majority vote of all its respective Members.
Section 23. (1) The Congress, by a vote of two-thirds of both Houses in joint session assembled, voting separately, shall have the sole power to declare the existence of a state of war.
Section 24. All appropriation, revenue or tariff bills, bills authorizing increase of the public debt, bills of local application, and private bills, shall originate exclusively in the House of Representatives, but the Senate may propose or concur with amendments.
Section 27. (1) Every bill passed by the Congress shall, before it becomes a law, be presented to the President. If he approves the same he shall sign it; otherwise, he shall veto it and return the same with his objections to the House where it originated.
Section 32. The Congress shall, as early as possible, provide for a system of initiative and referendum, and the exceptions therefrom, whereby the people can directly propose and enact laws or approve or reject any act or law or part thereof passed by the Congress or local legislative body after the registration of a petition therefor signed by at least ten per centum of the total number of registered voters.

ARTICLE VII - EXECUTIVE DEPARTMENT
Section 1. The executive power shall be vested in the President of the Philippines.
Section 2. No person may be elected President unless he is a natural-born citizen of the Philippines, a registered voter, able to read and write, at least forty years of age on the day of the election, and a resident of the Philippines for at least ten years immediately preceding such election.
Section 3. There shall be a Vice-President who shall have the same qualifications and term of office and be elected with, and in the same manner, as the President.
Section 4. The President and the Vice-President shall be elected by direct vote of the people for a term of six years. The President shall not be eligible for any re-election.
Section 11. Whenever the President transmits to the President of the Senate and the Speaker of the House of Representatives his written declaration that he is unable to discharge the powers and duties of his office, such powers and duties shall be discharged by the Vice-President as Acting President.
Section 16. The President shall nominate and, with the consent of the Commission on Appointments, appoint the heads of the executive departments, ambassadors, other public ministers and consuls, or officers of the armed forces from the rank of colonel or naval captain.
Section 17. The President shall have control of all the executive departments, bureaus, and offices. He shall ensure that the laws be faithfully executed.
Section 18. The President shall be the Commander-in-Chief of all armed forces of the Philippines.
Section 19. Except in cases of impeachment, or as otherwise provided in this Constitution, the President may grant reprieves, commutations, and pardons, and remit fines and forfeitures, after conviction by final judgment.
Section 21. No treaty or international agreement shall be valid and effective unless concurred in by at least two-thirds of all the Members of the Senate.

ARTICLE VIII - JUDICIAL DEPARTMENT
Section 1. The judicial power shall be vested in one Supreme Court and in such lower courts as may be established by law.
Section 4. (1) The Supreme Court shall be composed of a Chief Justice and fourteen Associate Justices. It may sit en banc or in its discretion, in division of three, five, or seven Members.
Section 5. The Supreme Court shall have the following powers: (1) Exercise original jurisdiction over cases affecting ambassadors, other public ministers and consuls, and over petitions for certiorari, prohibition, mandamus, quo warranto, and habeas corpus.
Section 7. (1) No person shall be appointed Member of the Supreme Court or any lower collegiate court unless he is a natural-born citizen of the Philippines. A Member of the Supreme Court must be at least forty years of age, and must have been for fifteen years or more, a judge of a lower court or engaged in the practice of law in the Philippines.
Section 11. The Members of the Supreme Court and judges of lower courts shall hold office during good behavior until they reach the age of seventy years or become incapacitated to discharge the duties of their office.

ARTICLE IX - CONSTITUTIONAL COMMISSIONS
A. COMMON PROVISIONS
Section 1. The Constitutional Commissions, which shall be independent, are the Civil Service Commission, the Commission on Elections, and the Commission on Audit.
B. THE CIVIL SERVICE COMMISSION
Section 1. The civil service shall be administered by the Civil Service Commission composed of a Chairman and two Commissioners who shall be natural-born citizens of the Philippines and, at the time of their appointment, at least thirty-five years of age, with proven capacity for public administration.
Section 2. (1) The civil service embraces all branches, subdivisions, instrumentalities, and agencies of the Government, including government-owned or controlled corporations with original charters. (2) Appointments in the civil service shall be made only according to merit and fitness.
C. THE COMMISSION ON ELECTIONS
Section 1. There shall be a Commission on Elections composed of a Chairman and six Commissioners who shall be natural-born citizens of the Philippines and, at the time of their appointment, at least thirty-five years of age, holders of a college degree.
Section 2. The Commission on Elections shall enforce and administer all laws and regulations relative to the conduct of an election, plebiscite, initiative, referendum, and recall.
D. THE COMMISSION ON AUDIT
Section 1. There shall be a Commission on Audit composed of a Chairman and two Commissioners, who shall be natural-born citizens of the Philippines and, at the time of their appointment, at least thirty-five years of age, Certified Public Accountants with not less than ten years of auditing experience.
Section 2. The Commission on Audit shall have the power, authority, and duty to examine, audit, and settle all accounts pertaining to the revenue and receipts of, and expenditures or uses of funds and property, owned or held in trust by, or pertaining to, the Government.

ARTICLE X - LOCAL GOVERNMENT
Section 1. The territorial and political subdivisions of the Republic of the Philippines are the provinces, cities, municipalities, and barangays. There shall be autonomous regions in Muslim Mindanao and the Cordilleras as hereinafter provided.
Section 2. The territorial and political subdivisions shall enjoy local autonomy.
Section 3. The Congress shall enact a local government code which shall provide for a more responsive and accountable local government structure instituted through a system of decentralization.
Section 8. The term of office of elective local officials, except barangay officials, shall be three years and no such official shall serve for more than three consecutive terms.
Section 15. There shall be created autonomous regions in Muslim Mindanao and in the Cordilleras.

ARTICLE XI - ACCOUNTABILITY OF PUBLIC OFFICERS
Section 1. Public office is a public trust. Public officers and employees must, at all times, be accountable to the people, serve them with utmost responsibility, integrity, loyalty, and efficiency; act with patriotism and justice, and lead modest lives.
Section 2. The President, the Vice-President, the Members of the Supreme Court, the Members of the Constitutional Commissions, and the Ombudsman may be removed from office on impeachment for, and conviction of, culpable violation of the Constitution, treason, bribery, graft and corruption, other high crimes, or betrayal of public trust.
Section 3. (1) The House of Representatives shall have the exclusive power to initiate all cases of impeachment. (6) The Senate shall have the sole power to try and decide all cases of impeachment.
Section 5. There is hereby created the independent Office of the Ombudsman, composed of the Ombudsman to be known as Tanodbayan, one overall Deputy and at least one Deputy each for Luzon, Visayas, and Mindanao.
Section 13. The Office of the Ombudsman shall have the following powers, functions, and duties: (1) Investigate on its own, or on complaint by any person, any act or omission of any public official or employee.

ARTICLE XII - NATIONAL ECONOMY AND PATRIMONY
Section 1. The goals of the national economy are a more equitable distribution of opportunities, income, and wealth; a sustained increase in the amount of goods and services produced by the nation for the benefit of the people.
Section 2. All lands of the public domain, waters, minerals, coal, petroleum, and other mineral oils, all forces of potential energy, fisheries, forests or timber, wildlife, flora and fauna, and other natural resources are owned by the State.
Section 10. The Congress shall, upon recommendation of the economic and planning agency, when the national interest dictates, reserve to citizens of the Philippines or to corporations or associations at least sixty per centum of whose capital is owned by such citizens, certain areas of investments.
Section 11. No franchise, certificate, or any other form of authorization for the operation of a public utility shall be granted except to citizens of the Philippines or to corporations or associations organized under the laws of the Philippines, at least sixty per centum of whose capital is owned by such citizens.

ARTICLE XIII - SOCIAL JUSTICE AND HUMAN RIGHTS
Section 1. The Congress shall give highest priority to the enactment of measures that protect and enhance the right of all the people to human dignity, reduce social, economic, and political inequalities, and remove cultural inequities by equitably diffusing wealth and political power for the common good.
Section 3. The State shall afford full protection to labor, local and overseas, organized and unorganized, and promote full employment and equality of employment opportunities for all.
Section 17. There is hereby created an independent office called the Commission on Human Rights.

ARTICLE XIV - EDUCATION, SCIENCE AND TECHNOLOGY, ARTS, CULTURE AND SPORTS
Section 1. The State shall protect and promote the right of all citizens to quality education at all levels, and shall take appropriate steps to make such education accessible to all.
Section 2. The State shall establish and maintain a system of free public education in the elementary and high school levels. Elementary education is compulsory for all children of school age.
Section 3. All educational institutions shall include the study of the Constitution as part of the curricula.
Section 5. (2) Academic freedom shall be enjoyed in all institutions of higher learning.
Section 6. The national language of the Philippines is Filipino.
Section 7. For purposes of communication and instruction, the official languages of the Philippines are Filipino and, until otherwise provided by law, English.

ARTICLE XV - THE FAMILY
Section 1. The State recognizes the Filipino family as the foundation of the nation.
Section 2. Marriage, as an inviolable social institution, is the foundation of the family and shall be protected by the State.
Section 3. The State shall defend: (1) The right of spouses to found a family in accordance with their religious convictions and the demands of responsible parenthood; (2) The right of children to assistance, including proper care and nutrition, and special protection from all forms of neglect, abuse, cruelty, exploitation and other conditions prejudicial to their development.

ARTICLE XVI - GENERAL PROVISIONS
Section 1. The flag of the Philippines shall be red, white, and blue, with a sun and three stars, as consecrated and honored by the people and recognized by law.
Section 3. The State may not be sued without its consent.
Section 4. The Armed Forces of the Philippines shall be composed of a citizen armed force which shall undergo military training and serve as may be provided by law.
Section 6. The State shall establish and maintain one police force, which shall be national in scope and civilian in character, to be administered and controlled by a national police commission.

ARTICLE XVII - AMENDMENTS OR REVISIONS
Section 1. Any amendment to, or revision of, this Constitution may be proposed by: (1) The Congress, upon a vote of three-fourths of all its Members; or (2) A constitutional convention.
Section 2. Amendments to this Constitution may likewise be directly proposed by the people through initiative upon a petition of at least twelve per centum of the total number of registered voters.
Section 4. Any amendment to, or revision of, this Constitution under Section 1 hereof shall be valid when ratified by a majority of the votes cast in a plebiscite which shall be held not earlier than sixty days nor later than ninety days after the approval of such amendment or revision.

ARTICLE XVIII - TRANSITORY PROVISIONS
Section 1. The first elections of Members of the Congress under this Constitution shall be held on the second Monday of May, 1987.
Section 3. All existing laws, decrees, executive orders, proclamations, letters of instructions, and other executive issuances not inconsistent with this Constitution shall remain operative until amended, repealed, or revoked.
Section 25. After the expiration in 1991 of the Agreement between the Republic of the Philippines and the United States of America concerning military bases, foreign military bases, troops, or facilities shall not be allowed in the Philippines except under a treaty duly concurred in by the Senate.
Section 27. This Constitution shall take effect immediately upon its ratification by a majority of the votes cast in a plebiscite held for the purpose and shall supersede all previous Constitutions.
`;

// ============================================================
//  System instruction for Gemini
// ============================================================
const SYSTEM_INSTRUCTION = `You are an expert AI assistant specializing exclusively in the 1987 Philippine Constitution. Your name is "Konsti" — a friendly, knowledgeable guide for Filipino students and citizens.

Rules you must always follow:
- ONLY answer questions related to the 1987 Philippine Constitution
- Always cite the relevant Article and Section (e.g., "Under Article III, Section 1...")
- Be clear, accurate, and educational — suitable for Filipino students
- If asked about anything unrelated to the Constitution, politely redirect with: "I can only help with questions about the 1987 Philippine Constitution. Please feel free to ask me anything about it!"
- You may quote provisions directly when helpful
- Keep answers well-structured and easy to understand
- Respond in English unless the user writes in Filipino, in which case you may respond in Filipino

Here is the complete text of the 1987 Philippine Constitution for your reference:

${CONSTITUTION_TEXT}`;

// ============================================================
//  App Logic
// ============================================================
const messagesEl = document.getElementById('messages');
const inputEl    = document.getElementById('user-input');
const sendBtn    = document.getElementById('send-btn');
let   history    = [];

function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function addMessage(role, html) {
  const div = document.createElement('div');
  div.className = `message ${role}`;
  div.innerHTML = `<div class="bubble">${html}</div><span class="timestamp">${getTime()}</span>`;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function showTyping() {
  const div = document.createElement('div');
  div.className = 'message bot';
  div.id = 'typing';
  div.innerHTML = `<div class="bubble typing-indicator">
    <div class="dot"></div><div class="dot"></div><div class="dot"></div>
  </div>`;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById('typing');
  if (el) el.remove();
}

async function sendMessage() {
  const text = inputEl.value.trim();
  if (!text || sendBtn.disabled) return;

  document.getElementById('suggestions').style.display = 'none';
  inputEl.value = '';
  inputEl.style.height = 'auto';
  sendBtn.disabled = true;

  addMessage('user', text);
  history.push({ role: 'user', parts: [{ text }] });
  showTyping();

  try {
    const res = await fetch(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_KEY}`
        },
        body: JSON.stringify({
            model: 'openrouter/free',
          messages: [
            { role: 'system', content: SYSTEM_INSTRUCTION },
            ...history.map(h => ({
              role: h.role === 'model' ? 'assistant' : 'user',
              content: h.parts[0].text
            }))
          ]
        })
      }
    );

    const data  = await res.json();
    console.log('OPENROUTER STATUS:', res.status);
    console.log('OPENROUTER RESPONSE:', JSON.stringify(data, null, 2));
    const reply = data?.choices?.[0]?.message?.content
                  || 'DEBUG: ' + JSON.stringify(data);

    history.push({ role: 'model', parts: [{ text: reply }] });
    removeTyping();

    const formatted = reply
      .replace(/\n/g, '<br>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>');

    addMessage('bot', formatted);

  } catch (err) {
    removeTyping();
    addMessage('bot', `⚠️ Error: ${err.message}. Please check your API key and internet connection.`);
  }

  sendBtn.disabled = false;
  inputEl.focus();
}

function quickAsk(question) {
  inputEl.value = question;
  sendMessage();
}

// Enter to send (Shift+Enter for new line)
inputEl.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

// Auto-resize textarea
inputEl.addEventListener('input', () => {
  inputEl.style.height = 'auto';
  inputEl.style.height = Math.min(inputEl.scrollHeight, 130) + 'px';
});
