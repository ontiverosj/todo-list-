/* FSY Sunday Lessons — tiny hash-routed viewer over window.FSY_DATA. */
(function () {
  'use strict';

  var DATA = window.FSY_DATA;
  var chapters = DATA.chapters;
  var curriculum = DATA.curriculum;
  var app = document.getElementById('app');

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function chapterUrl(slug) {
    return 'https://www.churchofjesuschrist.org/study/manual/for-the-strength-of-youth/' +
      slug + '?lang=eng';
  }

  function list(items) {
    return '<ul>' + items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
  }

  /** Chapter whose month matches today, if the curriculum has started. */
  function currentChapter() {
    var now = new Date();
    var key = now.toLocaleString('en-US', { month: 'long', year: 'numeric' });
    for (var i = 0; i < chapters.length; i++) {
      if (chapters[i].month === key) return chapters[i];
    }
    return null;
  }

  function renderIndex() {
    var current = currentChapter();
    var html = '';

    if (current) {
      html +=
        '<div class="now">' +
          '<div class="label">This month</div>' +
          '<h2><a href="#/' + esc(current.slug) + '">Chapter ' + current.number + ' — ' +
            esc(current.title) + '</a></h2>' +
          '<div class="ref">' + esc(current.scripture) + '</div>' +
        '</div>';
    } else {
      html +=
        '<div class="now">' +
          '<div class="label">Curriculum</div>' +
          '<h2>Twelve chapters, one per month</h2>' +
          '<div class="ref">Beginning Sunday, September 6, 2026.</div>' +
        '</div>';
    }

    html += '<h2 class="section">All chapters</h2><ol class="chapters">';
    chapters.forEach(function (c) {
      var isNow = current && c.number === current.number;
      html +=
        '<li><a class="chapter" href="#/' + esc(c.slug) + '"' +
          (isNow ? ' aria-current="true"' : '') + '>' +
          '<span class="num">' + c.number + '</span>' +
          '<span class="body">' +
            '<span class="title">' + esc(c.title) + '</span>' +
            '<span class="meta">' + esc(c.month) + ' · ' + esc(c.scripture) + '</span>' +
          '</span>' +
        '</a></li>';
    });
    html += '</ol>';

    app.innerHTML = html;
    document.title = 'FSY Sunday Lessons';
    window.scrollTo(0, 0);
  }

  function runSheet(rows) {
    return '<table class="runsheet"><tbody>' + rows.map(function (r) {
      return '<tr><td class="t">' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>';
    }).join('') + '</tbody></table>';
  }

  function patternSheet() {
    return runSheet((curriculum.method && curriculum.method.pattern) || []);
  }

  function seg(time, title, body) {
    return '<div class="seg">' +
      '<div class="segh"><span class="segt">' + esc(time) + '</span> ' + esc(title) + '</div>' +
      body +
    '</div>';
  }

  function sealHero(role, hero) {
    return '<div class="hero">' +
      '<h4>' + esc(role) + ' — ' + esc(hero.name) + '</h4>' +
      '<div class="ref">' + esc(hero.reference) + '</div>' +
      '<p>' + esc(hero.why) + '</p>' +
      '<ul class="seal-q">' +
        '<li><strong>S — Scene:</strong> What is happening in ' + esc(hero.reference) + '?</li>' +
        '<li><strong>E — Empathize:</strong> How would you feel if you were ' + esc(hero.name) + ' in that moment?</li>' +
        '<li><strong>A — About the Savior:</strong> What does this teach you about Jesus Christ?</li>' +
        '<li><strong>L — Live it:</strong> What will you do this week as a result?</li>' +
      '</ul>' +
    '</div>';
  }

  function renderChapter(ch) {
    var fmt = curriculum.format || { blockMinutes: 25, teachMinutes: 22 };
    var M = curriculum.method || {};

    var qa = ch.questionsAndAnswers.length
      ? '<details class="qa"><summary>"What about …?" questions in this chapter (' +
          ch.questionsAndAnswers.length + ')</summary>' + list(ch.questionsAndAnswers) + '</details>'
      : '';

    var qaPick = ch.questionsAndAnswers.length
      ? 'Take one of the "What about …?" questions above and run it through SEAL against a scripture that answers it.'
      : 'Take a question the class is actually asking and run it through SEAL against a scripture that answers it.';

    var sealList = (M.seal || []).map(function (s) {
      return '<li><strong>' + esc(s[0]) + ' — ' + esc(s[1]) + ':</strong> ' + esc(s[2]) + '</li>';
    }).join('');

    var html =
      '<a class="back" href="#/">← All chapters</a>' +
      '<div class="detail">' +
        '<div class="kicker">' + esc(ch.month) + ' · Chapter ' + ch.number + '</div>' +
        '<h1>' + esc(ch.title) + '</h1>' +
        '<p class="anchor">' + esc(ch.scripture) +
          ' · <a href="' + chapterUrl(ch.slug) + '" target="_blank" rel="noopener">Read the chapter →</a></p>' +

        // ---- objective ----
        '<div class="card objective">' +
          '<h3>Start with the objective, not the content</h3>' +
          '<p class="oq">' + esc(M.objectiveQuestion || '') + '</p>' +
          '<p class="ostem">' + esc(M.objectiveStem || '') + '</p>' +
          '<p class="obj">' + esc(ch.objective) + '</p>' +
          '<div class="wk"><span class="bad">Weak</span> ' + esc(M.objectiveWeakExample || '') + '</div>' +
          '<div class="wk"><span class="good">Strong</span> ' + esc(M.objectiveStrongExample || '') + '</div>' +
          '<p class="note">A weak objective names material to cover. A strong one names something ' +
            'to feel and one thing to do this week. If your objective is a topic, rewrite it before ' +
            'you plan anything else.</p>' +
        '</div>' +

        // ---- pattern ----
        '<div class="card"><h3>The pattern for ' + fmt.blockMinutes + ' minutes</h3>' +
          patternSheet() +
          '<p class="note">Note the middle: <strong>2–4 strong questions</strong>, not ten adequate ' +
            'ones. Fifteen minutes divided by four is under four minutes each — and a question worth ' +
            'asking takes longer than that to answer well.</p>' +
        '</div>' +

        // ---- SEAL ----
        '<div class="card seal">' +
          '<h3>SEAL — one repeatable engine for discussion</h3>' +
          '<ul>' + sealList + '</ul>' +
          '<p class="warn">♡ ' + esc(M.sealWarning || '') + '</p>' +
          '<p class="note">SEAL works on any passage, which is what makes it worth memorizing — you ' +
            'never again have to invent a discussion structure on Saturday night.</p>' +
        '</div>' +

        '<h2 class="section">The chapter in one page</h2>' +
        '<div class="card truths"><h3>Eternal truths</h3>' + list(ch.eternalTruths) + '</div>' +
        '<div class="card invites"><h3>Invitations</h3>' + list(ch.invitations) + '</div>' +
        '<div class="card blessings"><h3>Promised blessings</h3>' + list(ch.promisedBlessings) + '</div>' +
        qa +

        '<h2 class="section">The month, Sunday by Sunday</h2>' +

        // ---- fast Sunday ----
        '<div class="sunday">' +
          '<div class="when">Fast Sunday</div>' +
          '<h3>The anchor lesson</h3>' +
          patternSheet() +
          seg('2–3 min', 'Welcome & focus on one doctrine',
            '<p>Pick <strong>one</strong> eternal truth and name it out loud as the doctrine for ' +
            'today. One truth taught well beats all of them mentioned in passing — choose before ' +
            'Sunday, not in the room. Everything for the next fifteen minutes serves the one you picked.</p>') +
          seg('15–18 min', 'Scripture-centered discussion',
            '<p>Read <strong>' + esc(ch.scripture) + '</strong> and run SEAL on it:</p>' +
            '<ul class="seal-q">' +
              '<li><strong>S:</strong> What is happening in ' + esc(ch.scripture) + '?</li>' +
              '<li><strong>E:</strong> How would you feel if you were there?</li>' +
              '<li><strong>A:</strong> What does this teach about Jesus Christ?</li>' +
              '<li><strong>L:</strong> What will you do this week as a result?</li>' +
            '</ul>' +
            '<p>That is four questions — the whole budget. Resist adding a fifth.</p>') +
          seg('3–5 min', 'Testimony, application, one invitation',
            '<p>Read the promised blessings, then the invitations in the guide’s own words. Each ' +
            'young person picks <strong>one</strong> to work on this month — not all of them. Write ' +
            'them down and keep the list; you come back to it on the last Sunday. Testify briefly ' +
            'and end on time.</p>') +
        '</div>' +

        // ---- mid-month ----
        '<div class="sunday">' +
          '<div class="when">Mid-month Sundays</div>' +
          '<h3>Support and application</h3>' +
          '<p>Use the ' + esc(ch.month) + ' issue of the <em>For the Strength of Youth</em> magazine, ' +
            'which carries this chapter&rsquo;s supplemental material. These weeks are for ' +
            '<strong>application</strong>, not new doctrine.</p>' +
          patternSheet() +
          seg('2–3 min', 'Welcome & focus',
            '<p>Restate the same doctrine from fast Sunday, then: &ldquo;How is the invitation you ' +
            'picked going?&rdquo; Expect some to say badly. That is the useful answer — don’t rush past it.</p>') +
          seg('15–18 min', 'Scripture-centered discussion — pick one', list([
            'Have a young person teach one of this month’s invitations from their own experience.',
            qaPick,
            'Do the invitation instead of discussing it: service, family history, temple prep, writing a testimony.',
            'Take one article from this month’s magazine and discuss what it asks of you.'
          ]) + '<p class="note">The budget fits <em>one</em> of these. Keep it scripture-centered and ' +
            'hold to 2–4 strong questions.</p>') +
          seg('3–5 min', 'Testimony, application, one invitation',
            '<p>Back to the invitation each person chose. What is the next specific step this week? ' +
            'Testify and close.</p>') +
        '</div>' +

        // ---- last Sunday ----
        '<div class="sunday">' +
          '<div class="when">Last Sunday</div>' +
          '<h3>Scripture heroes</h3>' +
          '<p>People in the scriptures who lived this principle — young women study women, young men ' +
            'study men. The question underneath it: <em>Who am I? Who am I becoming?</em></p>' +
          patternSheet() +
          seg('2–3 min', 'Welcome & focus',
            '<p>Name the doctrine again, then the question for the day: <em>Who am I becoming?</em></p>') +
          seg('15–18 min', 'Scripture-centered discussion',
            '<p>This is what SEAL is built for — a person, a moment, and a choice.</p>' +
            sealHero('Young Women', ch.heroes.youngWomen) +
            sealHero('Young Men', ch.heroes.youngMen) +
            '<p class="warn">♡ Don’t skip <strong>E</strong>. &ldquo;How would you feel if you were ' +
            'there?&rdquo; is what turns ' + esc(ch.heroes.youngWomen.name) + ' and ' +
            esc(ch.heroes.youngMen.name) + ' from characters into people.</p>') +
          seg('3–5 min', 'Testimony, application, one invitation',
            '<p>Bring back the invitations chosen on fast Sunday. Ask what happened — honestly, ' +
            'including where it didn’t. Then ask <em>Who am I becoming?</em> directly, let it sit, ' +
            'and close.</p>') +
          '<p class="note">These two figures are suggestions from this guide, not an official ' +
            'assignment. Swap in anyone who fits your class better, and follow the material the ' +
            'Church publishes for that month.</p>' +
        '</div>' +

        // ---- running short ----
        '<h2 class="section">When you run short</h2>' +
        '<div class="card short">' +
          '<p>You will. Some Sundays quorum business eats ten minutes.</p>' +
          '<p><strong>Never cut:</strong> the scripture, the invitation, and your testimony. Those ' +
            'three fit in six minutes and are the lesson if everything else goes.</p>' +
          '<p><strong>Cut first:</strong> questions — drop from four to two. SEAL still works with ' +
            '<strong>S</strong> and <strong>L</strong> alone if it must, though you lose the part ' +
            'that makes it land.</p>' +
          '<p><strong>Do not</strong> solve a time problem by talking faster, or by skipping the ' +
            'moment where they choose an invitation — that choice is the objective.</p>' +
        '</div>' +

        '<h2 class="section">Before you teach</h2>' +
        '<div class="card">' + list([
          'Write the objective first — what should they feel, do, or become? Not a topic.',
          'Read chapter ' + ch.number + ' all the way through, including the "What about …?" answers',
          'Read ' + ch.scripture + ' in context',
          'Check the ' + ch.month + ' For the Strength of Youth magazine',
          'Choose the one doctrine you will teach — before Sunday',
          'Write your 2–4 strong questions and cut the fifth',
          'Decide now what you will drop if you lose five minutes',
          'Counsel with the quorum or class presidency — they lead, you support',
          'Know who in the room is having a hard month'
        ]) + '</div>' +
      '</div>';

    app.innerHTML = html;
    document.title = 'Chapter ' + ch.number + ': ' + ch.title + ' — FSY Sunday Lessons';
    window.scrollTo(0, 0);
  }

  function route() {
    var slug = (location.hash || '').replace(/^#\/?/, '');
    if (!slug) return renderIndex();
    for (var i = 0; i < chapters.length; i++) {
      if (chapters[i].slug === slug) return renderChapter(chapters[i]);
    }
    renderIndex();
  }

  window.addEventListener('hashchange', route);
  route();
})();
