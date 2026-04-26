const pieceFiles = {
  K: "king-w.svg",
  Q: "queen-w.svg",
  R: "rook-w.svg",
  B: "bishop-w.svg",
  N: "knight-w.svg",
  P: "pawn-w.svg",
  k: "king-b.svg",
  q: "queen-b.svg",
  r: "rook-b.svg",
  b: "bishop-b.svg",
  n: "knight-b.svg",
  p: "pawn-b.svg"
};

function pieceImage(piece) {
  const side = piece === piece.toUpperCase() ? "white" : "black";
  const label = `${side} ${pieceFiles[piece].split("-")[0]}`;
  return `<img class="piece-img ${side}" src="./assets/pieces-basic-svg/${pieceFiles[piece]}" alt="${label}" draggable="false">`;
}

const positions = [
  { fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1", focus: ["e4", "d5"] },
  { fen: "rnbqkbnr/ppp2ppp/3p4/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 0 3", focus: ["d4", "e5"] },
  { fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 3", focus: ["f3", "e5"] },
  { fen: "r1bq1rk1/ppp2ppp/2np1n2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7", focus: ["c1", "g5"] },
  { fen: "r2q1rk1/ppp2ppp/2npbn2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQR1K1 w - - 0 9", focus: ["e1", "e5"] },
  { fen: "r1bq1rk1/pp3ppp/2nbpn2/2pp4/3P4/2NBPN2/PPP2PPP/R1BQ1RK1 w - - 0 7", focus: ["c3", "d5"] },
  { fen: "r3r1k1/pp2qppp/2p2n2/2bp4/3P4/2NBPN2/PPQ2PPP/R3R1K1 w - - 0 15", focus: ["e1", "e7"] },
  { fen: "2r2rk1/pp2qppp/2n1bn2/3p4/3P4/2PBPN2/PP3PPP/R2QR1K1 w - - 0 16", focus: ["c1", "c8"] },
  { fen: "8/8/4k3/8/4K3/8/4P3/8 w - - 0 1", focus: ["e4", "e5"] },
  { fen: "8/5pk1/6p1/7p/5P1P/6P1/5K2/8 w - - 0 1", focus: ["f2", "g3"] },
  { fen: "8/8/4k3/3p4/3P4/4K3/8/8 w - - 0 1", focus: ["e3", "e4"] },
  { fen: "8/8/8/8/4k3/8/4K3/4R3 w - - 0 1", focus: ["e1", "e4"] },
  { fen: "6k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1", focus: ["g2", "g4"] },
  { fen: "2r3k1/5ppp/p3p3/1p6/8/P3P3/1P3PPP/2R3K1 w - - 0 1", focus: ["c1", "c7"] },
  { fen: "r4rk1/pp2qppp/2n2n2/2bp4/8/2NBPN2/PPQ2PPP/R3R1K1 b - - 0 1", focus: ["c5", "e3"] },
  { fen: "4rrk1/pp3ppp/2n1bq2/3p4/3P4/2PBPN2/PPQ2PPP/R3R1K1 w - - 0 1", focus: ["e1", "e8"] }
];

const specs = [
  ["Win the center before racing on a wing", "Opening", "Fight for central squares with pawns and pieces.", "GM attacks usually start after the center is stable. If the center can be challenged, the wing attack is secondary.", "The wrong plan starts a flank race while the opponent can strike back through the middle."],
  ["Develop knights to useful central posts", "Opening", "Bring a knight toward the center before spending time on side play.", "Knights on f3, c3, f6, and c6 influence key entry squares and make castling easier.", "A side pawn move does not add piece pressure or solve king safety."],
  ["Castle before opening the center", "Opening", "Secure the king, then open files.", "Open centers reward the player whose king is already safe and whose rooks can join quickly.", "Opening lines with the king still exposed gives the opponent forcing moves."],
  ["Do not move the same developed piece without a gain", "Opening", "Improve a new piece unless the repeat move wins something concrete.", "Grandmasters spend opening tempi on new force: more pieces, safer king, better center.", "A repeat move that only looks active falls behind in development."],
  ["Meet a flank attack with central play", "Opening", "Answer wing pawns by breaking or occupying the center.", "A wing attack takes time. Central counterplay makes that time expensive.", "Mirroring the wing attack lets the opponent keep the initiative they started."],
  ["Keep useful pawn tension", "Opening", "Maintain the central tension until a capture improves your pieces.", "Strong players avoid releasing tension because it tells the opponent where their pieces belong.", "Automatic exchanges often solve the opponent's development problem."],
  ["Develop with tempo when possible", "Opening", "Choose the developing move that also attacks or forces a concession.", "A useful tempo turns normal development into initiative.", "A quiet move can be fine, but missing a free tempo slows the whole position."],
  ["Punish early queen adventures", "Opening", "Develop while attacking the early queen.", "The queen is powerful but vulnerable in the opening; every chase can become a free developing move.", "Trying to win a pawn directly can let the queen escape with compensation."],
  ["Connect the rooks", "Opening", "Finish minor-piece development and clear the back rank.", "Connected rooks make open files matter and usually mark the end of opening duties.", "Starting a tactic before the rooks communicate leaves power unused."],
  ["Open lines when ahead in development", "Opening", "Use a pawn break or exchange to expose the undeveloped side.", "Development advantage is temporary. Opening the position cashes it in before the opponent catches up.", "Slow maneuvering lets the defender finish development."],
  ["Trade only when the trade helps your next move", "Opening", "Exchange pieces if it improves development, structure, or king safety.", "GM trades are rarely automatic; they are used to gain time, fix a weakness, or remove a defender.", "A neutral trade can release the opponent's cramped position."],
  ["Make prophylactic pawn moves only for a reason", "Opening", "Play h3 or a3 only when it stops a real idea or prepares one.", "Small pawn moves can be strong, but they also cost time and create squares.", "A cosmetic luft move may ignore a developing move that the position needs."],
  ["Choose the flexible pawn structure", "Opening", "Delay committing pawns until you know where both sides are castling.", "Flexible structures keep several plans available and make the opponent reveal intentions first.", "Locking the structure too early can make your own pieces passive."],
  ["Respect f2 and f7", "Opening", "Watch the weakest starting-point square near the king.", "Many classical attacks aim at f2 or f7 because only the king guards it at first.", "Ignoring that square allows simple tactics before strategy matters."],
  ["Develop the worst piece", "Opening", "Improve the piece with the fewest future squares.", "A position often improves fastest when the least active piece joins the game.", "Moving an already active piece can leave a hidden problem untouched."],
  ["Prepare pawn breaks before pushing them", "Opening", "Support the break with pieces first.", "A pawn break works when the resulting files and squares favor your pieces.", "An unsupported break becomes a weakness instead of a lever."],
  ["Use the c-pawn to challenge queen-pawn centers", "Opening", "Strike the d-pawn with c5 or c4 when the structure calls for it.", "Many GM queen-pawn games revolve around whether the c-file and d-pawn can be pressured.", "Passive development lets the opponent keep a comfortable central bind."],
  ["Opposite-side castling means tempo matters", "Opening", "Attack with forcing pawn moves and piece pressure.", "When kings are on opposite wings, each tempo can decide whose files open first.", "Slow improving moves often lose the race."],
  ["Do not grab poisoned pawns", "Opening", "Take material only if your queen or king will not lose time.", "A pawn is not free if capturing it gives the opponent development and open lines.", "Greedy captures often trade one pawn for several tempi."],
  ["Keep the king in the center only with a reason", "Opening", "Delay castling only when the center is closed or you gain concrete time.", "Strong players break rules for concrete benefits, not because the king seems safe for one move.", "Casual delay gives the opponent a clear target."],
  ["Use pins to slow development", "Opening", "Pin a knight when it increases central pressure or delays castling.", "A pin is strongest when the pinned piece has an important defensive job.", "A pin without follow-up may simply help the opponent gain time with a pawn push."],
  ["Recapture toward piece activity", "Opening", "Choose the recapture that opens a line or improves a minor piece.", "Pawn structure matters, but piece activity often decides the early middlegame.", "Recapturing by habit can leave the better file closed."],
  ["Trade queens only when the rest of the position agrees", "Opening", "Exchange queens if your king safety, development, or endgame improves.", "Queen trades are strategic decisions, not emotional ones.", "Trading just to avoid pressure can leave a worse minor-piece game."],
  ["Claim space without overextending", "Opening", "Advance pawns only as far as your pieces can defend them.", "Space is useful when it restricts the opponent and gives your pieces squares.", "Loose advanced pawns become hooks and targets."],
  ["Target the uncastled king", "Opening", "Open the center or create threats before the king escapes.", "An uncastled king is a temporary target; GM games show urgency when the window opens.", "Playing a slow flank move may let the king castle away."],
  ["Improve pieces before launching tactics", "Middlegame", "First place every piece where it can join the tactic.", "Tactics appear naturally when several pieces attack the same zone.", "A one-piece tactic is easier to defend and often unsound."],
  ["Attack the base of a pawn chain", "Middlegame", "Undermine the pawn that supports the chain.", "The head of a chain looks advanced, but the base is what keeps it alive.", "Attacking the front pawn can waste time against a well-defended point."],
  ["Use outposts for knights", "Middlegame", "Install a knight on a square enemy pawns cannot chase.", "A secure knight outpost can dominate bishops, rooks, and pawn breaks.", "A pretty square is not an outpost if a pawn can drive the knight away."],
  ["Open a file before doubling rooks", "Middlegame", "Create or claim an open file, then stack heavy pieces.", "Doubled rooks need a road. Without an entry file, they only look impressive.", "Doubling on a closed file may give the opponent time to switch wings."],
  ["Double rooks on the file that has entry squares", "Middlegame", "Choose the file with a seventh-rank or invasion target.", "The best open file is the one that leads somewhere.", "Owning a file with no entry point may be symbolic rather than useful."],
  ["Place the queen behind the attacking rook", "Middlegame", "Support the rook so trades or entry threats favor you.", "Heavy pieces work best when the front piece can enter and the rear piece keeps pressure.", "Putting the queen first can expose it to tempo-gaining attacks."],
  ["Trade the opponent's best defender", "Middlegame", "Remove the piece that holds the position together.", "A sacrifice or exchange often works because one defender is overloaded.", "Trading a random piece may reduce your attacking force instead."],
  ["Create a second weakness", "Middlegame", "Switch sides after fixing the first target.", "One weakness can be defended. Two weaknesses force the defender to split resources.", "Piling forever on one defended point can stall the advantage."],
  ["Use minority attacks to create targets", "Middlegame", "Advance the pawn minority to damage the larger pawn chain.", "GM minority attacks are not random pawn storms; they create a backward pawn or open file.", "Waiting passively lets the larger center stay mobile."],
  ["Do not attack without enough attackers", "Middlegame", "Add one more piece before forcing matters.", "A common attacking count is attackers versus defenders. The extra attacker often makes the tactic real.", "Starting too early gives the defender easy trades."],
  ["Calculate forcing moves first", "Middlegame", "Check, capture, and threaten before quiet candidate moves.", "Forcing moves define what is tactically possible and reduce the calculation tree.", "Quiet moves can be beautiful, but missing a forcing resource changes the evaluation."],
  ["A pinned piece is a poor defender", "Middlegame", "Attack something guarded by a pinned piece.", "Pinned pieces often appear to defend but cannot legally or practically move.", "Counting a pinned defender as fully active leads to bad trades."],
  ["Use discovered attacks to gain time", "Middlegame", "Move the front piece with tempo and reveal the rear piece.", "Discovered attacks turn one move into two threats.", "A normal attack may let the opponent answer one threat cleanly."],
  ["Attack along color complexes", "Middlegame", "Use the color of your strong bishop or weak enemy squares.", "If a color complex is weak, every piece should help exploit those squares.", "Switching colors can abandon the very weakness you created."],
  ["Do not trade your good bishop for a bad knight", "Middlegame", "Keep the minor piece that controls the important squares.", "Piece value changes with pawn structure. A good bishop can be worth more than a passive knight.", "Equal material trades can still be strategic concessions."],
  ["Trade bad pieces for active pieces", "Middlegame", "Exchange your problem piece for one of the opponent's useful pieces.", "Good trades improve the whole army even when material stays level.", "Keeping a bad piece out of pride can freeze your position."],
  ["Put rooks behind passed pawns", "Middlegame", "Place the rook behind your passer or behind the opponent's passer.", "From behind, the rook supports advance or attacks the pawn as it moves.", "A rook in front of its own passer can block progress."],
  ["Use pawn breaks to activate pieces", "Middlegame", "Open the line where your pieces are already aimed.", "The right pawn break releases stored piece energy.", "A break on the wrong side only creates new weaknesses."],
  ["When ahead in material, trade pieces not pawns", "Middlegame", "Simplify the opponent's attacking chances while keeping winning pawns.", "Piece trades reduce tactical risk; pawn trades can remove your winning material.", "Trading pawns too eagerly can leave no winning route."],
  ["When attacking, keep pieces on the board", "Middlegame", "Avoid trades that reduce your attacking force without a clear gain.", "The defender wants exchanges. The attacker needs enough material to mate or win decisive material.", "Trading attackers can turn initiative into nothing."],
  ["Use the seventh rank", "Middlegame", "Invade with a rook or queen onto the seventh rank.", "The seventh rank attacks pawns from the side and often traps the king.", "Checking from afar may be less valuable than permanent invasion."],
  ["Make luft before back-rank tactics appear", "Middlegame", "Give the king an escape square when back-rank pressure is real.", "GM defense often includes a quiet pawn move before tactics force it.", "Ignoring back-rank danger can make every rook trade tactical."],
  ["Do not weaken squares around your king", "Middlegame", "Move pawns near the king only when the benefit is concrete.", "Pawn moves cannot be taken back; each one creates holes.", "Chasing a piece with a king pawn can invite a lasting attack."],
  ["Use prophylaxis against the opponent's plan", "Middlegame", "Ask what the opponent wants, then stop the most useful version.", "Strong moves often combine improvement with prevention.", "Only following your own idea can allow the opponent's strongest resource."],
  ["Centralize the queen when the center is safe", "Middlegame", "Place the queen where it supports both wings.", "A centralized queen can switch targets faster than any other piece.", "A queen raid on the edge may be trapped or irrelevant."],
  ["Keep tension when the opponent lacks useful moves", "Middlegame", "Do not resolve the position for the defender.", "Tension forces the opponent to calculate and can create zugzwang-like discomfort.", "Clarifying too soon may hand the opponent a simple plan."],
  ["Fix a weakness before attacking it", "Middlegame", "Stop the target from moving, then pile on it.", "A fixed pawn or square cannot run away from pressure.", "Attacking a mobile target may just push it to safety."],
  ["Use exchange sacrifices for dark or light squares", "Middlegame", "Give material only when the square control and initiative persist.", "Classic exchange sacrifices work because the compensation does not disappear after one move.", "Sacrificing for a single threat is rarely enough."],
  ["Blockade passed pawns with a knight", "Middlegame", "Put a knight on the square in front of the passer.", "Knights are excellent blockaders because they still attack while stopping the pawn.", "A rook blockade can become passive and tied down."],
  ["Do not open lines toward your own king", "Middlegame", "Check whether a pawn break exposes your king more than theirs.", "Open lines are useful only if they point at the correct king.", "A flashy break can help the opponent's rooks first."],
  ["Use overloading tactics", "Middlegame", "Force one defender to protect two important things.", "Overloaded pieces fail because one move cannot meet both threats.", "Attacking a well-defended single target may not be enough."],
  ["Improve king safety before grabbing material", "Middlegame", "Remove threats, then collect pawns.", "Material only matters if the king survives the next wave.", "Taking a pawn under attack can lose more than it wins."],
  ["Trade into favorable pawn structures", "Middlegame", "Choose exchanges that leave the better pawn majority or weakness map.", "The position after the trade matters more than the trade itself.", "Winning a tempo before entering a bad structure can still be a mistake."],
  ["Keep bishops on open diagonals", "Middlegame", "Open or preserve the diagonal your bishop controls.", "Long-range bishops become stronger as lines clear.", "Locking your own bishop behind pawns turns it into a spectator."],
  ["Use rook lifts when files are blocked", "Middlegame", "Swing the rook across the third or fourth rank.", "A rook lift brings heavy pieces to the king when normal files are unavailable.", "Shuffling on the back rank may never create an attacking route."],
  ["Do not chase ghosts", "Middlegame", "Improve the position unless there is a concrete threat.", "Grandmasters distinguish real threats from moves that merely look scary.", "Defending against a non-threat gives away the initiative."],
  ["The initiative can outweigh a pawn", "Middlegame", "Spend a pawn if it keeps forcing moves and active pieces.", "A pawn is small payment for sustained threats, development, and king exposure.", "Clinging to every pawn can let the opponent coordinate."],
  ["Convert space into a breakthrough", "Middlegame", "Use your space advantage to prepare a timed pawn break.", "Space alone does not win; it must become entry squares, open files, or a passed pawn.", "Simply holding space may allow the defender to reorganize."],
  ["Defend actively", "Defense", "Meet threats with counter-threats or improving moves.", "Passive defense gives the attacker unlimited tries. Active defense changes the move order.", "Only covering squares can leave every piece tied down."],
  ["Return material to finish development", "Defense", "Give back a pawn or exchange if it neutralizes the attack.", "Material advantage is worthless if the king stays exposed.", "Trying to keep everything often lets the attack grow."],
  ["Trade attacking pieces", "Defense", "Exchange the opponent's most dangerous attacker.", "Every removed attacker lowers the chance of a decisive tactic.", "Trading a harmless piece may leave the real attacker in place."],
  ["Challenge the attacking pawn chain", "Defense", "Strike the base or open a counter-file.", "Pawn storms need support. Undermining that support can stop the whole attack.", "Waiting for the pawns to arrive gives the attacker easy targets."],
  ["Create an escape square under control", "Defense", "Make luft where the opponent cannot immediately exploit it.", "A safe escape square removes many back-rank and mating patterns.", "A careless luft move can create the exact hook the attacker needs."],
  ["Do not defend a lost pawn forever", "Defense", "Use the pawn as bait to activate pieces.", "Sometimes the best defense is letting go of a doomed weakness and playing for activity.", "Tying pieces to a weak pawn can lose the rest of the board."],
  ["Find the opponent's quiet threat", "Defense", "Look past checks and identify the improving move they want.", "The strongest attacking move is often the quiet one that makes all threats unstoppable.", "Only calculating checks can miss the move that decides the game."],
  ["Block open lines with tempo", "Defense", "Interpose a piece that also attacks or improves coordination.", "A defensive block is stronger when it gains time or forces a trade.", "A purely passive block may be chased away."],
  ["Simplify when under attack", "Defense", "Trade queens or heavy pieces if the resulting position is playable.", "Removing the main attacking pieces can turn danger into a technical position.", "Avoiding all trades may preserve the opponent's threats."],
  ["Counterattack the enemy king", "Defense", "Use threats against their king to slow the attack.", "An attacker must answer mate threats too; counterplay is a defensive resource.", "Defending only your own king can make the opponent's attack risk-free."],
  ["Centralize the king in pawn endings", "Endgame", "Bring the king toward the action immediately.", "In pawn endings, the king becomes the strongest piece.", "Waiting with pawns while the king is far away usually loses tempi."],
  ["Use opposition", "Endgame", "Take the square directly in front of the enemy king at the right distance.", "Opposition forces the other king to yield entry squares.", "Pushing the pawn too soon can give the defender the opposition."],
  ["Create outside passed pawns", "Endgame", "Use a wing majority to distract the enemy king.", "An outside passer pulls the king away from the decisive side.", "Central shuffling may never stretch the defender."],
  ["Passed pawns must be pushed when safe", "Endgame", "Advance the passer once it cannot be blockaded profitably.", "A passed pawn gains strength with every square it crosses.", "Overprotecting a passer can waste the moment to run."],
  ["Rooks belong behind passed pawns", "Endgame", "Place the rook behind the passed pawn, yours or theirs.", "Behind the pawn, the rook grows stronger as the pawn advances.", "A rook in front can become a blocker instead of a helper."],
  ["Activate the rook before taking pawns", "Endgame", "Choose activity over one pawn when rooks remain.", "Active rooks create counterplay and win pawns later.", "A passive pawn grab can trap the rook in defense."],
  ["Cut off the enemy king", "Endgame", "Use the rook to deny files or ranks to the opposing king.", "King exclusion often matters more than immediate checks.", "Random checks can drive the king closer to safety."],
  ["Put the king in front of your passed pawn", "Endgame", "Lead the pawn with the king when possible.", "The king clears promotion squares and shields the pawn from attack.", "Pushing from behind without king support often stalls."],
  ["Do not put pawns on the same color as your bishop", "Endgame", "Keep pawns on squares your bishop does not occupy or need to defend.", "A bishop needs open diagonals and targets on the opposite color.", "Locking pawns on the bishop's color limits its range."],
  ["Good knight versus bad bishop needs fixed pawns", "Endgame", "Fix enemy pawns on squares your knight can attack.", "A knight dominates when the bishop is blocked by its own pawns.", "Opening the position may release the bishop."],
  ["Bishops of opposite color favor the attacker", "Endgame", "Use initiative and passed pawns instead of assuming a draw.", "Opposite-colored bishops draw many pure endings but can amplify attacks with other pieces.", "Trading into it blindly can miss winning chances or drawing resources."],
  ["Use triangulation", "Endgame", "Lose a tempo with the king to hand the move back.", "Triangulation wins key opposition positions by changing whose turn it is.", "Direct king moves can repeat without progress."],
  ["Know the square of the pawn", "Endgame", "Check whether the king can enter the pawn's promotion square.", "The square rule tells whether a king can stop a runner without calculating every move.", "Chasing from too far away wastes a move when the pawn already wins."],
  ["Do not rush pawn trades when ahead", "Endgame", "Keep pawns unless the trade creates a winning passer.", "Extra pawns are winning chances. Trading them can erase the advantage.", "Simplifying pawns too much can leave a drawn bare ending."],
  ["When worse, trade pawns not pieces", "Endgame", "Reduce the number of winning targets.", "The defender wants fewer pawns and enough pieces to hold active blockades.", "Trading pieces while many pawns remain can make the attacker's king stronger."],
  ["Create a protected passed pawn", "Endgame", "Use connected pawns so one passer is defended by another.", "A protected passer ties down the enemy king permanently.", "An isolated passer can be blockaded and won."],
  ["Shoulder the enemy king", "Endgame", "Use your king to block the opposing king's route.", "Endgame races are often won by denying the shortest path.", "Running straight with the pawn can allow the king to catch up."],
  ["Do not check from too close in rook endings", "Endgame", "Keep checking distance so the king cannot attack your rook.", "Long checking distance makes rook defense effective.", "Close checks let the king gain tempi by attacking the rook."],
  ["Use the bridge in rook endings", "Endgame", "Shield the king from checks with the rook when the pawn reaches the seventh.", "The Lucena bridge converts many rook-and-pawn endings.", "Hiding forever from checks may never make progress."],
  ["Use the Philidor third-rank defense", "Endgame", "Hold the third rank before the pawn reaches it.", "The Philidor setup stops the king from advancing and then checks from behind.", "Passive back-rank waiting can lose after the king advances."],
  ["Queen endings require perpetual-check awareness", "Endgame", "Check king safety before grabbing another pawn.", "Queens create endless checks. The winning side must escape checks, not only count material.", "A greedy capture may allow a forced draw."],
  ["Knight endings resemble pawn endings", "Endgame", "Centralize the king and calculate pawn races carefully.", "Knights are slow at stopping distant passers, so king activity matters greatly.", "Treating it like a heavy-piece ending can miss pawn-race tactics."],
  ["Two bishops need open diagonals", "Endgame", "Open the board and use both colors.", "The bishop pair becomes strongest when targets exist on both color complexes.", "Locking the center can reduce the bishops to one useful diagonal."],
  ["Use zugzwang as a winning method", "Endgame", "Improve until the opponent has no useful waiting move.", "Many technical wins come from running the defender out of moves.", "Forcing too early can release the defender from the bind."],
  ["Convert by improving the king last if it is already safe", "Endgame", "Only spend king tempi when no tactical conversion is available.", "In technical positions, the king should improve with a clear destination.", "Aimless king moves can let counterplay appear."],
  ["Make every check earn something", "Defense", "Check only if it wins time, trades, or changes the attack.", "Useless checks help the opponent improve their king position.", "Checking because it is available can throw away the defensive move you need."],
  ["Avoid automatic recaptures", "Middlegame", "Before recapturing, look for a stronger in-between move.", "Intermezzi are common in GM games because captures change forcing move order.", "Automatic recapture may miss a check, threat, or winning zwischenzug."],
  ["Use decoys to pull defenders away", "Middlegame", "Force a key piece onto a square where another tactic works.", "A decoy works by making the defender's legal move tactically fatal.", "A direct attack may fail while the defender remains on the right square."],
  ["Use deflection against overloaded guards", "Middlegame", "Attack the guard so it must abandon its duty.", "Deflection is the tactical version of overloading.", "Capturing material first can let the defender keep guarding the key point."],
  ["Do not trade into a lost pawn ending", "Endgame", "Evaluate the king-and-pawn ending before exchanging the last pieces.", "Many piece endings are drawable while the pawn ending after trades is lost.", "Trading because it looks simpler can simplify into defeat."],
  ["The bishop pair is a long-term asset", "Middlegame", "Keep both bishops unless the trade wins structure, time, or king safety.", "Two bishops control both colors and grow stronger in open positions.", "Giving one up casually may leave you weak on the color it controlled."],
  ["Use a space advantage to restrict counterplay", "Middlegame", "Stop breaks first, then attack.", "The player with more space should deny freeing moves before expanding.", "Attacking while allowing the freeing break can lose the whole bind."],
  ["Choose plans from pawn structure", "Middlegame", "Let pawn chains, majorities, and open files choose your plan.", "GM planning starts with the structure because it changes slowly.", "A plan copied from another opening may not fit this pawn map."],
  ["Calculate the opponent's best reply", "Middlegame", "Trust a move only after testing the strongest defense.", "A move is good because it survives resistance, not because your idea looks attractive.", "Calculating only your own threats creates false confidence."],
  ["Stop counterplay before conversion", "Endgame", "Remove the defender's active resource before taking more material.", "Winning positions are converted by reducing risk, then advancing.", "Grabbing material while allowing counterplay can turn a win into a fight."],
  ["Use the principle of two results", "Endgame", "Press in a way that risks no loss.", "Grandmasters convert small edges by making the opponent suffer without allowing counterplay.", "Forcing a speculative line may give the defender the only chances they need."],
  ["Improve the least active piece in quiet positions", "Middlegame", "When no tactic exists, upgrade the worst piece.", "Quiet GM moves often look simple because they solve the position's biggest inefficiency.", "Hunting for tactics in a quiet position can create weaknesses."],
  ["Make pawn moves serve pieces", "Middlegame", "Push pawns to open lines, gain squares, or restrict enemy pieces.", "Pawns are strategic tools, not just space markers.", "A pawn push without a piece purpose may become a hook."],
  ["Use tempo to force favorable trades", "Middlegame", "Attack a piece while offering the exchange you want.", "Tempo lets you make the opponent accept the structure or trade you prefer.", "Offering a trade without tempo gives the opponent full choice."],
  ["Never ignore king geometry", "Endgame", "Count paths, body blocks, and promotion squares before moving pawns.", "Endgames are geometry. One square of king distance often decides everything.", "A natural pawn push may lose because it changes the king race."]
];

const categoryDistractors = {
  Opening: [
    "Start a side-pawn race before finishing development.",
    "Move the queen repeatedly to hunt a loose pawn.",
    "Trade pieces automatically because equal trades feel safe.",
    "Ignore king safety and make one more attacking move."
  ],
  Middlegame: [
    "Grab a pawn and let the opponent activate every piece.",
    "Trade your most active piece just to reduce material.",
    "Make a threat with one piece and hope the tactic works.",
    "Push a pawn that opens lines toward your own king."
  ],
  Endgame: [
    "Push pawns first and leave the king far from the action.",
    "Trade pawns quickly because fewer pieces means easier play.",
    "Give checks without changing the position.",
    "Put the rook passively in front of your own passer."
  ],
  Defense: [
    "Defend passively and wait for the attacker to run out of ideas.",
    "Hold every pawn even if your pieces stay tied down.",
    "Move a king pawn because it chases one piece for one move.",
    "Answer only the visible threat and ignore counterplay."
  ]
};

const gmPatternFamilies = [
  ["Opening", "Italian center", "Use d4 only when your pieces can recapture actively.", "In Italian structures, the d4 break works when development and king safety make the open center favorable.", "Pushing d4 without support can leave the e-pawn loose and the king under central fire."],
  ["Opening", "Ruy Lopez pressure", "Increase pressure before resolving the e5 tension.", "Ruy Lopez play often improves pieces until the defender must make a concession.", "Early captures can release the defender before your buildup matters."],
  ["Opening", "Sicilian counterplay", "Meet a wing attack with a central or queenside break.", "Sicilian GM games show that counterplay must arrive before the direct attack becomes decisive.", "Defending passively lets the attacker choose every pawn break."],
  ["Opening", "French pawn chain", "Attack the base of the chain with c5 and f6 ideas.", "French structures revolve around undermining the pawn chain rather than admiring its front.", "Only attacking the advanced pawn lets the chain keep its support."],
  ["Opening", "Caro-Kann space", "Challenge the advanced center before it becomes fixed.", "Caro-Kann defense depends on timely breaks that trade space for structure and piece activity.", "Waiting too long gives White a stable space advantage."],
  ["Opening", "Queen's Gambit tension", "Keep central tension until the recapture improves a piece.", "Queen's Gambit positions reward patience because pawn tension defines piece squares.", "Clarifying the center too soon can give the opponent easy development."],
  ["Opening", "King's Indian timing", "Prepare the pawn storm while watching the center break.", "King's Indian attacks work when the center stays closed long enough for the kingside play.", "Launching pawns while the center opens can expose your own king."],
  ["Opening", "Catalan diagonal", "Preserve the long bishop diagonal unless the trade wins something concrete.", "Catalan pressure comes from long-range bishop activity against queenside and central targets.", "Trading the bishop casually removes the soul of the position."],
  ["Middlegame", "isolated queen pawn", "Use activity before the isolated pawn becomes a pure weakness.", "IQP positions are dynamic: pieces, open files, and e5 or c5 breaks must justify the pawn.", "Defending the pawn passively lets the opponent blockade and trade down."],
  ["Middlegame", "hanging pawns", "Advance hanging pawns only when the break opens lines for your pieces.", "Hanging pawns can be strong or weak depending on whether they move with piece support.", "Pushing one pawn without timing creates fixed targets."],
  ["Middlegame", "minority attack", "Create a queenside weakness before switching targets.", "Minority attacks are designed to damage a larger pawn chain and create a second front.", "A direct kingside attack may ignore the structure's natural target."],
  ["Middlegame", "backward pawn", "Fix the backward pawn, occupy the square in front, then attack it.", "Backward pawns are won by blockade first and pressure second.", "Attacking before the pawn is fixed lets it advance or trade."],
  ["Middlegame", "open file", "Invade on the open file only after controlling the entry square.", "Owning a file matters when a rook can reach the seventh or attack a fixed weakness.", "Doubling without an entry square can look active but accomplish little."],
  ["Middlegame", "outpost knight", "Trade the defender, then install the knight on the outpost.", "A permanent outpost often requires removing the piece that can challenge it.", "Jumping in too early may let the opponent exchange the knight favorably."],
  ["Middlegame", "bishop pair", "Open the position gradually for the two bishops.", "The bishop pair becomes a lasting asset when diagonals and targets exist on both colors.", "Locking the structure makes the bishops look good but play poorly."],
  ["Middlegame", "opposite-side castling", "Use forcing pawn moves and avoid slow improvements.", "Opposite-side castling is a race where tempi and open files decide the attack.", "A quiet move can be one tempo too slow."],
  ["Middlegame", "space advantage", "Stop freeing breaks before expanding further.", "Space converts best when the cramped side has no clean pawn break.", "Adding more space while allowing a break can lose control."],
  ["Middlegame", "weak color complex", "Put pieces on the weak color and trade the defender of that color.", "Color-complex play works because the defender cannot cover every hole once the key bishop is gone.", "Switching to the other color abandons the weakness you created."],
  ["Middlegame", "heavy-piece attack", "Bring the last heavy piece before forcing the attack.", "Many GM attacks succeed only after queen and both rooks coordinate on one zone.", "Starting with too few attackers lets the defense trade down."],
  ["Middlegame", "central break", "Open the center when the enemy king or pieces are unready.", "A central break is the standard answer to poor coordination or an exposed king.", "A flank move may miss the moment to punish the center."],
  ["Defense", "king under fire", "Trade the most dangerous attacker even if it costs a pawn.", "Defensive material decisions should be judged by king safety first.", "Keeping material while the attack grows is the wrong priority."],
  ["Defense", "passive rook", "Activate the rook with counterplay instead of guarding one weakness forever.", "Rooks defend best from active squares where they threaten counterplay.", "A tied-down rook can make the whole position collapse."],
  ["Defense", "pawn storm", "Strike the base of the storm before the files open.", "Pawn storms rely on support; undermining the base slows or reverses the attack.", "Waiting until contact gives the attacker the file they wanted."],
  ["Defense", "back rank", "Make a safe escape square before tactics force it.", "Back-rank problems distort every calculation until the king has air.", "Ignoring the issue can make normal rook moves illegal tactically."],
  ["Defense", "sacrifice defense", "Return material to complete coordination.", "A timely material return often kills the attack and leaves the defender better coordinated.", "Trying to keep the extra material may leave every piece overloaded."],
  ["Defense", "counter-threat", "Answer a threat with a stronger forcing threat when possible.", "Counterplay makes the attacker spend tempi defending instead of adding pressure.", "Purely passive defense lets the attacker improve without cost."],
  ["Endgame", "rook activity", "Activate the rook before counting pawns.", "Rook endings are governed by activity more than small material differences.", "A pawn grab with a passive rook often gives the opponent enough counterplay."],
  ["Endgame", "king opposition", "Win the key square before pushing the pawn.", "King-and-pawn endings are about opposition and entry squares, not automatic pawn pushes.", "Pushing too early can hand the opposition to the defender."],
  ["Endgame", "outside passer", "Create the outside passer to pull the king away.", "Outside passed pawns win by stretching the enemy king away from the decisive wing.", "Central waiting may never overload the defender."],
  ["Endgame", "bishop ending", "Put pawns on the opposite color from your bishop.", "A bishop needs mobility and targets; friendly pawns on its color restrict both.", "Fixing your pawns on the bishop's color can turn the bishop passive."],
  ["Endgame", "knight ending", "Centralize the king because knights are slow against distant passers.", "Knight endings often become pawn races where king distance is decisive.", "Treating the knight as a rook can miss far-side pawn breaks."],
  ["Endgame", "queen checks", "Escape perpetual checks before taking more material.", "Queen endings are won by finding shelter from checks, not by collecting every pawn.", "Greedy captures can allow a forced draw."],
  ["Endgame", "Lucena setup", "Build the rook bridge once the pawn reaches the seventh.", "The bridge is the clean method for converting many rook-and-pawn endings.", "Running from checks without a bridge can repeat forever."],
  ["Endgame", "Philidor setup", "Hold the third rank until the pawn advances.", "The Philidor defense draws by denying king entry before switching to rear checks.", "Retreating too soon lets the strong king advance."],
  ["Middlegame", "overloaded defender", "Force the defender to choose between two duties.", "Overloading wins because one piece cannot guard two decisive points.", "Attacking only one guarded target lets the defender hold."],
  ["Middlegame", "zwischenzug", "Look for the in-between check or threat before recapturing.", "Grandmaster tactics often change the move order with an intermezzo.", "Automatic recapture can miss a forcing resource."]
];

const planVerbs = [
  "Exploit",
  "Neutralize",
  "Convert",
  "Prepare",
  "Restrict",
  "Challenge",
  "Improve",
  "Provoke",
  "Blockade",
  "Coordinate"
];

const boardContexts = [
  "with both kings castled",
  "while one rook is still undeveloped",
  "after the center has been fixed",
  "when the opponent threatens a pawn break",
  "with queens still on the board",
  "after one minor piece has been traded",
  "when the open file has no entry square yet",
  "with a loose back rank",
  "when the pawn structure points to one wing",
  "before simplifying into the ending"
];

const extraSpecs = Array.from({ length: 300 }, (_, index) => {
  const family = gmPatternFamilies[index % gmPatternFamilies.length];
  const verb = planVerbs[index % planVerbs.length];
  const context = boardContexts[Math.floor(index / gmPatternFamilies.length) % boardContexts.length];
  const number = index + 101;
  return [
    `${verb} the ${family[1]} ${context}`,
    family[0],
    family[2],
    `${family[3]} Here the practical GM habit is to choose the move that fits the structure before calculating flashy alternatives.`,
    `${family[4]} In this pattern, the mistake is choosing a move that looks active but does not solve the position's main demand.`
  ];
});

const allSpecs = [...specs.slice(0, 100), ...extraSpecs];

const principles = allSpecs.map((spec, index) => {
  const position = positions[index % positions.length];
  return {
    id: index + 1,
    title: spec[0],
    category: spec[1],
    answer: spec[2],
    principle: spec[3],
    wrongReason: spec[4],
    fen: position.fen,
    focus: position.focus,
    prompt: `Position ${index + 1}: what is the best grandmaster principle to apply here?`
  };
});

const state = {
  index: 0,
  filter: "All",
  search: "",
  replay: false,
  answered: new Set(JSON.parse(localStorage.getItem("gmLabAnswered") || "[]")),
  mistakes: new Set(JSON.parse(localStorage.getItem("gmLabMistakes") || "[]")),
  correct: Number(localStorage.getItem("gmLabCorrect") || 0),
  streak: Number(localStorage.getItem("gmLabStreak") || 0)
};

const els = {
  board: document.querySelector("#board"),
  title: document.querySelector("#title"),
  category: document.querySelector("#category"),
  prompt: document.querySelector("#prompt"),
  options: document.querySelector("#options"),
  feedback: document.querySelector("#feedback"),
  principleText: document.querySelector("#principleText"),
  list: document.querySelector("#principleList"),
  score: document.querySelector("#score"),
  streak: document.querySelector("#streak"),
  seen: document.querySelector("#seen"),
  mistakes: document.querySelector("#mistakes"),
  continue: document.querySelector("#continue"),
  next: document.querySelector("#next"),
  prev: document.querySelector("#prev"),
  search: document.querySelector("#search"),
  allPuzzles: document.querySelector("#allPuzzles"),
  replayMistakes: document.querySelector("#replayMistakes"),
  tabs: document.querySelectorAll(".tab")
};

function parseFen(fen) {
  const boardPart = fen.split(" ")[0];
  const rows = boardPart.split("/");
  return rows.flatMap((row) => {
    const squares = [];
    for (const char of row) {
      if (Number.isInteger(Number(char)) && char !== "0") {
        for (let i = 0; i < Number(char); i += 1) squares.push("");
      } else {
        squares.push(char);
      }
    }
    return squares;
  });
}

function squareName(index) {
  const file = "abcdefgh"[index % 8];
  const rank = 8 - Math.floor(index / 8);
  return `${file}${rank}`;
}

function renderBoard(principle) {
  const pieces = parseFen(principle.fen);
  els.board.innerHTML = "";
  pieces.forEach((piece, index) => {
    const square = document.createElement("div");
    const coord = squareName(index);
    const light = (Math.floor(index / 8) + index) % 2 === 0;
    square.className = `square ${light ? "light" : "dark"}`;
    square.dataset.coord = coord;
    if (principle.focus[0] === coord) square.classList.add("from");
    if (principle.focus[1] === coord) square.classList.add("to");
    if (piece && piece === piece.toUpperCase()) square.classList.add("white-piece");
    if (piece && piece === piece.toLowerCase()) square.classList.add("black-piece");
    square.innerHTML = piece ? pieceImage(piece) : "";
    els.board.append(square);
  });
}

function shuffleDeterministic(items, seed) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = (seed * 17 + i * 31) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function optionsFor(principle) {
  const distractors = categoryDistractors[principle.category];
  return shuffleDeterministic([principle.answer, ...distractors.slice(0, 3)], principle.id);
}

function filteredPrinciples() {
  const query = state.search.trim().toLowerCase();
  return principles.filter((principle) => {
    if (state.replay && !state.mistakes.has(principle.id)) return false;
    const categoryMatch = state.filter === "All" || principle.category === state.filter;
    const text = `${principle.title} ${principle.answer} ${principle.principle}`.toLowerCase();
    return categoryMatch && (!query || text.includes(query));
  });
}

function renderList() {
  const visible = filteredPrinciples();
  els.list.innerHTML = "";
  visible.forEach((principle) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = principle.id === principles[state.index].id ? "is-active" : "";
    button.innerHTML = `<strong>${principle.id}. ${principle.title}</strong><span>${principle.category}</span>`;
    button.addEventListener("click", () => {
      state.index = principle.id - 1;
      render();
    });
    item.append(button);
    els.list.append(item);
  });
}

function renderStats() {
  els.score.textContent = state.correct;
  els.streak.textContent = state.streak;
  els.seen.textContent = state.answered.size;
  els.mistakes.textContent = state.mistakes.size;
  els.replayMistakes.disabled = state.mistakes.size === 0;
  els.allPuzzles.classList.toggle("is-active", !state.replay);
  els.replayMistakes.classList.toggle("is-active", state.replay);
  localStorage.setItem("gmLabAnswered", JSON.stringify([...state.answered]));
  localStorage.setItem("gmLabMistakes", JSON.stringify([...state.mistakes]));
  localStorage.setItem("gmLabCorrect", String(state.correct));
  localStorage.setItem("gmLabStreak", String(state.streak));
}

function selectOption(button, choice, principle) {
  const isCorrect = choice === principle.answer;
  const wasAnswered = state.answered.has(principle.id);
  state.answered.add(principle.id);
  if (isCorrect && !wasAnswered) state.correct += 1;
  state.streak = isCorrect ? state.streak + 1 : 0;
  if (isCorrect && state.replay) state.mistakes.delete(principle.id);
  if (!isCorrect) state.mistakes.add(principle.id);

  [...els.options.children].forEach((option) => {
    option.disabled = true;
    const text = option.dataset.choice;
    if (text === principle.answer) option.classList.add("correct");
  });

  if (!isCorrect) button.classList.add("wrong");
  els.feedback.hidden = false;
  els.feedback.classList.toggle("is-wrong", !isCorrect);
  els.feedback.innerHTML = isCorrect
    ? `<strong>Correct.</strong> ${state.replay ? "Removed from the replay queue. " : ""}${principle.principle}`
    : `<strong>Not this time.</strong> ${principle.wrongReason} Correct principle: ${principle.answer} ${principle.principle}`;
  els.principleText.textContent = principle.principle;
  renderStats();
  renderList();
}

function renderOptions(principle) {
  els.options.innerHTML = "";
  optionsFor(principle).forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.dataset.choice = choice;
    button.innerHTML = `<span class="key">${String.fromCharCode(65 + index)}</span><span>${choice}</span>`;
    button.addEventListener("click", () => selectOption(button, choice, principle));
    els.options.append(button);
  });
}

function go(delta) {
  const visible = filteredPrinciples();
  if (!visible.length) {
    state.replay = false;
    render();
    return;
  }
  const currentId = principles[state.index].id;
  const visibleIndex = Math.max(0, visible.findIndex((item) => item.id === currentId));
  const nextVisible = visible[(visibleIndex + delta + visible.length) % visible.length];
  state.index = nextVisible.id - 1;
  render();
}

function render() {
  const visible = filteredPrinciples();
  if (!visible.length) {
    els.title.textContent = state.replay ? "Replay queue is clear" : "No puzzles match";
    els.category.textContent = state.replay ? "Replay" : state.filter;
    els.prompt.textContent = state.replay
      ? "Mistakes you solve correctly are removed from the replay queue."
      : "Try a different search or category.";
    els.principleText.textContent = state.replay
      ? "Return to all puzzles to keep training."
      : "No lesson is selected.";
    els.feedback.hidden = true;
    els.board.innerHTML = "";
    els.options.innerHTML = "";
    els.list.innerHTML = "";
    renderStats();
    return;
  }
  if (visible.length && !visible.some((item) => item.id === principles[state.index].id)) {
    state.index = visible[0].id - 1;
  }

  const principle = principles[state.index];
  els.title.textContent = `${principle.id}. ${principle.title}`;
  els.category.textContent = principle.category;
  els.prompt.textContent = state.replay
    ? `Replay queue: solve this missed position again. ${principle.prompt}`
    : principle.prompt;
  els.principleText.textContent = "Choose an answer to reveal the lesson behind this position.";
  els.feedback.hidden = true;
  els.feedback.classList.remove("is-wrong");
  renderBoard(principle);
  renderOptions(principle);
  renderList();
  renderStats();
}

els.next.addEventListener("click", () => go(1));
els.prev.addEventListener("click", () => go(-1));
els.continue.addEventListener("click", () => go(1));
els.search.addEventListener("input", (event) => {
  state.search = event.target.value;
  render();
});
els.allPuzzles.addEventListener("click", () => {
  state.replay = false;
  render();
});
els.replayMistakes.addEventListener("click", () => {
  if (!state.mistakes.size) return;
  state.replay = true;
  const firstMistake = principles.find((principle) => state.mistakes.has(principle.id));
  if (firstMistake) state.index = firstMistake.id - 1;
  render();
});
els.tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    state.filter = tab.dataset.filter;
    els.tabs.forEach((item) => item.classList.toggle("is-active", item === tab));
    render();
  });
});

render();
