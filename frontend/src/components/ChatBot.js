import React, { useState, useEffect } from 'react';
import './ChatBot.css';

const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { type: 'bot', text: 'Welcome to Christ the King Catholic Church! How can I help you today?' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    // FAQ Database with keywords and responses - Expanded Knowledge Base
    const faqDatabase = [
        // Mass and Services
        {
            keywords: ['mass', 'time', 'schedule', 'service', 'when'],
            response: 'Our Mass schedule is:\n• Sunday: 8:00 AM, 10:30 AM, 6:00 PM\n• Weekdays: Monday-Friday at 7:00 AM and 12:10 PM\n• Saturday: 8:00 AM and 5:30 PM (Vigil Mass)\n\nHoly Days of Obligation have special schedules - check our Events page!'
        },
        {
            keywords: ['confession', 'reconciliation', 'penance', 'confess'],
            response: 'Confession times:\n• Saturday: 4:00 PM - 5:00 PM\n• Sunday: 30 minutes before each Mass\n• Wednesday: 6:00 PM - 7:00 PM\n• Or by appointment - call (555) 123-4567\n\nFirst reconciliation for children is available after preparation.'
        },
        // Sacraments
        {
            keywords: ['baptism', 'baptize', 'christening'],
            response: 'Baptism preparation classes are held monthly. Requirements:\n• Parents must be registered parishioners\n• At least one godparent must be a practicing Catholic\n• Preparation class required before scheduling\n\nContact: info@ctkcatholic.org or (555) 123-4567'
        },
        {
            keywords: ['marriage', 'wedding', 'marry', 'engaged'],
            response: 'Congratulations on your engagement! Marriage preparation:\n• 6-month minimum notice required\n• Pre-Cana classes or Engaged Encounter retreat\n• Meeting with the priest\n• Marriage preparation inventory\n\nContact Fr. John at info@ctkcatholic.org to begin.'
        },
        {
            keywords: ['confirmation'],
            response: 'Confirmation Programs:\n• Youth: 2-year preparation starting in 7th grade\n• Adults: Through RCIA program (Sept-Easter)\n\nRequirements: Baptismal certificate, sponsor letter, service hours.\nContact Religious Education office for details.'
        },
        {
            keywords: ['first communion', 'eucharist', 'holy communion'],
            response: 'First Holy Communion:\n• 2-year preparation starting in 1st grade\n• Child must be baptized Catholic\n• Family must be registered parishioners\n• Parent meetings required\n\nFirst Communion is typically celebrated in May.'
        },
        {
            keywords: ['anointing', 'sick', 'hospital', 'dying', 'last rites'],
            response: 'Anointing of the Sick:\n• Available for anyone seriously ill, elderly, or facing surgery\n• Communal Anointing Mass held twice yearly\n• For emergencies, call (555) 123-4567 (24/7)\n\nPriest visits to hospitals and homebound available weekly.'
        },
        {
            keywords: ['funeral', 'death', 'burial', 'memorial', 'deceased'],
            response: 'Funeral Services:\n• Contact the parish office immediately after a death\n• Vigil Service (wake), Funeral Mass, and Burial available\n• Bereavement support group meets monthly\n• Memorial Masses can be scheduled\n\nCall (555) 123-4567 for immediate assistance.'
        },
        // Location & Contact
        {
            keywords: ['address', 'location', 'where', 'directions', 'parking'],
            response: 'Christ the King Catholic Church\n123 Faith Avenue, Your City, ST 12345\n\nNear corner of Faith Ave and Hope Street\n\nParking: Free parking lot behind church (entrance on Hope St), plus street parking available.'
        },
        {
            keywords: ['contact', 'phone', 'email', 'call', 'office'],
            response: 'Contact Information:\n📞 Phone: (555) 123-4567\n📧 Email: info@ctkcatholic.org\n🌐 Website: www.ctkcatholic.org\n\nOffice Hours: Mon-Fri, 9:00 AM - 5:00 PM\nClosed for lunch: 12:00 - 1:00 PM'
        },
        // Giving & Donations
        {
            keywords: ['donate', 'giving', 'tithe', 'offering', 'contribute', 'money'],
            response: 'Ways to Give:\n• Online giving through our website\n• Collection basket during Mass\n• Mail checks to parish office\n• Automatic bank transfer\n• Stock donations\n• Planned giving/bequest\n\nVisit our Donate page or contact the office for assistance.'
        },
        // Faith Formation
        {
            keywords: ['rcia', 'convert', 'become catholic', 'join church'],
            response: 'RCIA (Rite of Christian Initiation of Adults):\n• For those interested in becoming Catholic\n• Sessions begin in September\n• Weekly meetings Thursday evenings\n• Culminates at Easter Vigil\n\nNo commitment required to attend inquiry sessions!'
        },
        {
            keywords: ['religious education', 'ccd', 'sunday school', 'children classes'],
            response: 'Religious Education Programs:\n• Pre-K to 8th grade: Sundays 9:15-10:15 AM\n• Sacramental prep (1st Communion, Reconciliation)\n• Registration opens in August\n\nContact RE Director: re@ctkcatholic.org'
        },
        {
            keywords: ['youth', 'teen', 'high school', 'life teen', 'young'],
            response: 'Youth Ministry:\n• Life Teen (High School): Sundays 7:00 PM\n• EDGE (Middle School): Wednesdays 6:30 PM\n• Summer mission trips & retreats\n• Confirmation preparation\n\nContact: youth@ctkcatholic.org'
        },
        {
            keywords: ['bible study', 'scripture', 'bible'],
            response: 'Bible Study Groups:\n• Wednesday Morning: 10:00 AM (Women\'s group)\n• Thursday Evening: 7:00 PM (Co-ed)\n• Sunday after 10:30 AM Mass\n\nCurrent studies are posted on our Events page. All are welcome!'
        },
        // Prayer & Devotions
        {
            keywords: ['adoration', 'eucharistic', 'holy hour', 'blessed sacrament'],
            response: 'Eucharistic Adoration:\n• Every Friday: 9:00 AM - 5:00 PM\n• First Friday: 24-hour adoration\n• First Saturday: 7:00 AM - 8:00 AM\n\nSignup available for committed adorers. Chapel is open daily 6AM-9PM.'
        },
        {
            keywords: ['rosary', 'mary', 'marian'],
            response: 'Rosary & Marian Devotions:\n• Rosary before daily Mass (30 min prior)\n• Family Rosary: First Saturdays 7:00 PM\n• May Crowning celebration\n• Legion of Mary meets Tuesdays 7:00 PM\n\nRosary guides available in the church vestibule.'
        },
        {
            keywords: ['stations', 'cross', 'lent', 'lenten'],
            response: 'Lenten Devotions:\n• Stations of the Cross: Fridays 7:00 PM in Lent\n• Soup Suppers: Fridays 6:00 PM\n• Penance Services before Easter\n• Lenten retreat available\n\nCheck Events page for full Lenten schedule.'
        },
        // Ministries
        {
            keywords: ['volunteer', 'help', 'serve', 'ministry', 'ministries', 'get involved'],
            response: 'Ministry Opportunities:\n• Liturgical: Lectors, Eucharistic Ministers, Altar Servers, Ushers\n• Music: Choir, Cantor, Musicians\n• Outreach: St. Vincent de Paul, Food Pantry, Prison Ministry\n• Education: RE Teachers, RCIA Team\n• Service: Knights, Ladies Guild\n\nVisit our Ministries page or contact volunteer@ctkcatholic.org'
        },
        {
            keywords: ['choir', 'music', 'sing', 'musician'],
            response: 'Music Ministry:\n• Adult Choir: Wednesdays 7:00 PM (sings at 10:30 AM Mass)\n• Contemporary Group: Sundays 6:00 PM Mass\n• Children\'s Choir: Saturdays 10:00 AM\n• Instrumentalists welcome!\n\nContact: music@ctkcatholic.org'
        },
        {
            keywords: ['knight', 'kofc', 'men', 'council'],
            response: 'Knights of Columbus:\n• Council #1234 meets 2nd Tuesday monthly\n• Fish Fry during Lent\n• Charity fundraisers\n• Community service\n\nCatholic men 18+ are welcome! Contact: knights@ctkcatholic.org'
        },
        {
            keywords: ['ladies guild', 'women', 'altar society'],
            response: 'Ladies Guild/Altar Society:\n• Meets 1st Wednesday monthly at 10:00 AM\n• Altar care and decoration\n• Funeral luncheon ministry\n• Social events and fundraisers\n\nAll women of the parish are welcome!'
        },
        {
            keywords: ['food pantry', 'food bank', 'hungry', 'needy'],
            response: 'Food Pantry:\n• Open Tuesdays & Thursdays 10:00 AM - 12:00 PM\n• Serves registered families in our community\n• Donations accepted during office hours\n• Volunteers needed!\n\nContact: outreach@ctkcatholic.org'
        },
        {
            keywords: ['vincent de paul', 'svdp', 'assistance', 'help needed', 'emergency'],
            response: 'St. Vincent de Paul Society:\n• Provides emergency assistance with rent, utilities, food\n• Confidential help available\n• Call helpline: (555) 123-HELP\n• Meets Mondays 7:00 PM\n\nTo request assistance or volunteer, call our helpline.'
        },
        // Events & Activities
        {
            keywords: ['event', 'happening', 'upcoming', 'calendar', 'activities'],
            response: 'Upcoming events are posted on our Events page! Regular activities:\n• Fish Fry (Lent Fridays)\n• Parish Picnic (June)\n• Fall Festival (October)\n• Christmas Concert (December)\n• Check our Events and News pages for current listings!'
        },
        {
            keywords: ['live stream', 'online', 'virtual', 'watch', 'broadcast'],
            response: 'Live Stream:\n• Sunday 10:30 AM Mass streamed weekly\n• Special events and holy days\n• Available on our website\'s Live Stream page\n• Also on Facebook and YouTube\n\nRecorded Masses available for 1 week after.'
        },
        // Parish Information
        {
            keywords: ['history', 'parish', 'founded', 'about'],
            response: 'Christ the King Parish History:\n• Founded in 1952\n• Current church building dedicated in 1975\n• Serving the community for over 70 years\n• Named for the Solemnity of Christ the King\n\nVisit our About page for more history and photos!'
        },
        {
            keywords: ['priest', 'pastor', 'father', 'clergy', 'deacon'],
            response: 'Our Clergy:\n• Pastor: Fr. John Smith\n• Parochial Vicar: Fr. Michael Jones\n• Deacon: Dcn. Robert Williams\n• Deacon: Dcn. Thomas Moore\n\nFor appointments, contact the parish office.'
        },
        {
            keywords: ['register', 'registration', 'new member', 'join parish', 'parishioner'],
            response: 'Welcome! To register as a parishioner:\n• Fill out form at parish office\n• Or register online at our website\n• New parishioner welcome session monthly\n\nBenefits: Sacramental records, RE enrollment, certificate requests, parish communications.'
        },
        {
            keywords: ['bulletin', 'newsletter', 'announcements'],
            response: 'Parish Communications:\n• Weekly bulletin available at Mass and online\n• Email newsletter (subscribe on website)\n• Flocknote text alerts\n• Facebook and Instagram updates\n\nVisit our website to subscribe!'
        },
        {
            keywords: ['hall', 'rent', 'facility', 'room', 'reception', 'party'],
            response: 'Facility Rentals:\n• Parish Hall: Seats 200, full kitchen\n• Meeting rooms: Various sizes\n• Outdoor pavilion available\n\nPriority given to parishioners. Contact office for availability and rates.'
        },
        {
            keywords: ['school', 'catholic school', 'education'],
            response: 'Christ the King Catholic School:\n• Pre-K through 8th grade\n• Faith-based education\n• Accredited curriculum\n• Before/after care available\n\nContact school office: (555) 123-4568 or school@ctkcatholic.org'
        },
        // Quick Prayers
        {
            keywords: ['pray', 'prayer', 'praying'],
            response: 'Prayer Intentions:\n• Submit prayer requests on our Prayer Wall\n• Intentions remembered at daily Mass\n• Prayer chain for urgent needs\n• Adoration for personal prayer\n\n"The Lord is near to all who call on him." - Psalm 145:18'
        },
        // Social Media
        {
            keywords: ['facebook', 'instagram', 'twitter', 'social media', 'follow'],
            response: 'Follow us on Social Media:\n• Facebook: @ChristTheKingCatholic\n• Instagram: @ctkcatholic\n• YouTube: Christ the King Parish\n• Twitter/X: @CTKParish\n\nStay connected for updates, photos, and inspiration!'
        },
        // Holy Days
        {
            keywords: ['holy day', 'obligation', 'christmas', 'easter', 'holiday'],
            response: 'Holy Days of Obligation:\n• Christmas, Mary Mother of God (Jan 1)\n• Ascension, Assumption (Aug 15)\n• All Saints (Nov 1), Immaculate Conception (Dec 8)\n\nSpecial Mass times announced in bulletin and online. Easter Triduum schedule posted in Lent.'
        }
    ];

    const findBestResponse = (userMessage) => {
        const lowerMessage = userMessage.toLowerCase();

        // Find matching FAQ
        for (const faq of faqDatabase) {
            if (faq.keywords.some(keyword => lowerMessage.includes(keyword))) {
                return faq.response;
            }
        }

        // Default response if no match found
        return 'I\'m not sure about that. Please contact our parish office at (555) 123-4567 or info@ctkcatholic.org for assistance. You can also ask me about:\n• Mass times\n• Sacraments (Baptism, Confirmation, Marriage)\n• Confession times\n• Our location\n• How to get involved';
    };

    const handleSend = () => {
        if (!inputValue.trim()) return;

        // Add user message
        const userMessage = { type: 'user', text: inputValue };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');

        // Show typing indicator
        setIsTyping(true);

        // Simulate bot "thinking" time
        setTimeout(() => {
            const botResponse = findBestResponse(inputValue);
            setMessages(prev => [...prev, { type: 'bot', text: botResponse }]);
            setIsTyping(false);
        }, 800);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        const chatMessages = document.querySelector('.chatbot-messages');
        if (chatMessages) {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }, [messages, isTyping]);

    return (
        <>
            {/* Floating Chat Button */}
            <button
                className={`chatbot-toggle ${isOpen ? 'open' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle chat"
            >
                {isOpen ? '✕' : '💬'}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className="chatbot-window">
                    <div className="chatbot-header">
                        <div className="chatbot-header-content">
                            <div className="chatbot-avatar">✝</div>
                            <div>
                                <h4>Parish Assistant</h4>
                                <p>Ask me anything!</p>
                            </div>
                        </div>
                    </div>

                    <div className="chatbot-messages">
                        {messages.map((msg, index) => (
                            <div key={index} className={`message ${msg.type}`}>
                                <div className="message-content">
                                    {msg.text.split('\n').map((line, i) => (
                                        <React.Fragment key={i}>
                                            {line}
                                            {i < msg.text.split('\n').length - 1 && <br />}
                                        </React.Fragment>
                                    ))}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="message bot">
                                <div className="message-content typing-indicator">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="chatbot-input">
                        <input
                            type="text"
                            placeholder="Type your question..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                        />
                        <button onClick={handleSend} disabled={!inputValue.trim()}>
                            Send
                        </button>
                    </div>

                    <div className="chatbot-suggestions">
                        <button onClick={() => setInputValue('What are the Mass times?')}>Mass Times</button>
                        <button onClick={() => setInputValue('How do I get baptized?')}>Baptism</button>
                        <button onClick={() => setInputValue('Where are you located?')}>Location</button>
                    </div>
                </div>
            )}
        </>
    );
};

export default ChatBot;
