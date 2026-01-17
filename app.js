// ===== Extracted inline <script> block 1 =====
            // Only load visual edit scripts when inside an iframe
            if (window.self !== window.top) {
                // Load debug monitor script
                var debugMonitorScript = document.createElement('script');
                debugMonitorScript.src = 'https://assets.emergent.sh/scripts/debug-monitor.js';
                document.head.appendChild(debugMonitorScript);

                // Configure Tailwind
                window.tailwind = window.tailwind || {};
                tailwind.config = {
                    corePlugins: { preflight: false },
                };

                // Load Tailwind CDN
                var tailwindScript = document.createElement('script');
                tailwindScript.src = 'https://cdn.tailwindcss.com';
                document.head.appendChild(tailwindScript);
            }
        

// ===== Extracted inline <script> block 2 =====
            !(function (t, e) {
                var o, n, p, r;
                e.__SV ||
                    ((window.posthog = e),
                    (e._i = []),
                    (e.init = function (i, s, a) {
                        function g(t, e) {
                            var o = e.split(".");
                            2 == o.length && ((t = t[o[0]]), (e = o[1])),
                                (t[e] = function () {
                                    t.push(
                                        [e].concat(
                                            Array.prototype.slice.call(
                                                arguments,
                                                0,
                                            ),
                                        ),
                                    );
                                });
                        }
                        ((p = t.createElement("script")).type =
                            "text/javascript"),
                            (p.crossOrigin = "anonymous"),
                            (p.async = !0),
                            (p.src =
                                s.api_host.replace(
                                    ".i.posthog.com",
                                    "-assets.i.posthog.com",
                                ) + "/static/array.js"),
                            (r =
                                t.getElementsByTagName(
                                    "script",
                                )[0]).parentNode.insertBefore(p, r);
                        var u = e;
                        for (
                            void 0 !== a ? (u = e[a] = []) : (a = "posthog"),
                                u.people = u.people || [],
                                u.toString = function (t) {
                                    var e = "posthog";
                                    return (
                                        "posthog" !== a && (e += "." + a),
                                        t || (e += " (stub)"),
                                        e
                                    );
                                },
                                u.people.toString = function () {
                                    return u.toString(1) + ".people (stub)";
                                },
                                o =
                                    "init me ws ys ps bs capture je Di ks register register_once register_for_session unregister unregister_for_session Ps getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey canRenderSurveyAsync identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty Es $s createPersonProfile Is opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing Ss debug xs getPageViewId captureTraceFeedback captureTraceMetric".split(
                                        " ",
                                    ),
                                n = 0;
                            n < o.length;
                            n++
                        )
                            g(u, o[n]);
                        e._i.push([i, s, a]);
                    }),
                    (e.__SV = 1));
            })(document, window.posthog || []);
            posthog.init("phc_xAvL2Iq4tFmANRE7kzbKwaSqp1HJjN7x48s3vr0CMjs", {
                api_host: "https://us.i.posthog.com",
                person_profiles: "identified_only", // or 'always' to create profiles for anonymous users as well,
                session_recording: {
                    recordCrossOriginIframes: true,
                },
            });
        

// ===== Extracted inline <script> block 3 =====
      (function(){
        const HOTEL_WHATSAPP = '967776666795';
        const modal = document.getElementById('bookingModal');
        const content = modal?.querySelector('.booking-content');
        const closeBtn = modal?.querySelector('.close-modal');
        const form = document.getElementById('bookingForm');
        const toast = document.getElementById('ehToast');

        if(!modal || !content || !closeBtn || !form) return;

        const fullName = document.getElementById('bf_fullName');
        const docType = document.getElementById('bf_docType');
        const docNo = document.getElementById('bf_docNo');
        const phone = document.getElementById('bf_phone');
        const stayType = document.getElementById('bf_stayType');
        const duration = document.getElementById('bf_duration');
        const durationCustomWrap = document.getElementById('bf_durationCustomWrap');
        const durationCustom = document.getElementById('bf_durationCustom');
        const date = document.getElementById('bf_date');
        const dayHidden = document.getElementById('bf_day');
        const dayRadios = Array.from(modal.querySelectorAll('input[name="bf_day_pick"]'));
        const guestsHidden = document.getElementById('bf_guests');
        const guestsText = document.getElementById('bf_guestsText');
        const minusBtn = document.getElementById('bf_minus');
        const plusBtn = document.getElementById('bf_plus');
        const groomsHidden = document.getElementById('bf_grooms');
        const toggleBtns = Array.from(modal.querySelectorAll('.toggle-btn'));
        const note = document.getElementById('bf_note');
        const copyBtn = document.getElementById('bf_copy');

        function showToast(message){
          if(!toast) return;
          toast.textContent = message;
          toast.style.display = 'block';
          clearTimeout(showToast._t);
          showToast._t = setTimeout(()=>{ toast.style.display='none'; }, 2200);
        }

        function openModal(){
          modal.hidden = false;
          modal.setAttribute('aria-hidden','false');
          document.body.classList.add('booking-modal-open');
          setTimeout(()=>{ fullName?.focus?.(); }, 20);
        }

        function closeModal(){
          modal.hidden = true;
          modal.setAttribute('aria-hidden','true');
          document.body.classList.remove('booking-modal-open');
        }

        function buildMessage(){
          const durationValue = duration.value === 'مخصص' ? (durationCustom.value || 'مخصص') : duration.value;
          const lines = [
            '📌 حجز جديد — فندق ايسن السياحي',
            '',
            `👤 الاسم: ${fullName.value}`,
            `🪪 نوع الوثيقة: ${docType.value}`,
            `🔢 رقم الوثيقة: ${docNo.value}`,
            `📞 الجوال: ${phone.value}`,
            `🏨 نوع الإقامة: ${stayType.value}`,
            `⏳ المدة: ${durationValue}`,
            `📆 تاريخ الحجز: ${((dayHidden?.value||'').trim() ? ((dayHidden.value||'').trim() + ' - ') : '')}${date.value}`,
            `👥 عدد الأفراد: ${guestsHidden.value}`,
            `💍 حجز لعرسان: ${groomsHidden.value}`,
          ];
          const n = (note.value || '').trim();
          if(n) lines.push(`📝 ملاحظة: ${n}`);
          lines.push('', '—', 'تم الإرسال عبر نموذج الحجز في الموقع');
          return lines.join("\n");
        }

        function validateForm(){
          // Handle custom duration requirement
          if(duration.value === 'مخصص'){
            durationCustomWrap.style.display = 'block';
            durationCustom.required = true;
          }else{
            durationCustomWrap.style.display = 'none';
            durationCustom.required = false;
          }

          // Native validation
          if(!form.checkValidity()){
            form.reportValidity();
            return false;
          }
          return true;
        }

                // Attach open handlers to any element (outside the modal) that contains: حجز / احجز / booking / book
        function normalizeTriggerText(t){
          return (t || '')
            .replace(/\s+/g,' ')
            // remove emojis & punctuation (keep Arabic/English letters, numbers, spaces)
            .replace(/[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF0-9A-Za-z ]+/g,'')
            .trim()
            .toLowerCase();
        }

        function wireTriggers(){
          const triggers = new Set();
          const isTrigger = (txt)=>{
            if(!txt) return false;
            // Arabic
            if(txt.includes('حجز') || txt.includes('احجز') || txt.includes('الحجز')) return true;
            // English
            if(txt.includes('booking') || txt.includes('book') || txt.includes('reserve')) return true;
            return false;
          };

          document.querySelectorAll('button, a').forEach(el=>{
            if(el.closest('#bookingModal')) return; // don't trigger from inside the modal itself
            const txt = normalizeTriggerText(el.textContent);
            if(isTrigger(txt)) triggers.add(el);
          });

          // Fix any "details" buttons in room cards -> turn into "احجز الآن"
          document.querySelectorAll('.room-card .room-actions button, .room-card .room-actions a.btn').forEach(btn=>{
            const raw = (btn.textContent || '').trim();
            const low = raw.toLowerCase();
            if(raw.includes('تفاصيل') || low.includes('details') || raw.includes('عرض التفاصيل')){
              btn.textContent = 'احجز الآن';
              btn.classList.add('btn-primary');
              btn.classList.remove('btn-outline');
            }
          });

          triggers.forEach(el=>{
            el.addEventListener('click', (e)=>{
              e.preventDefault();
              openModal();
            });
          });
        }

        wireTriggers();

        // Header hide/show on scroll (hide on down, show on up)
        const header = document.querySelector('.hotel-header');
        let lastY = window.scrollY || 0;
        function onScroll(){
          const y = window.scrollY || 0;
          if(header){
            header.classList.toggle('scrolled', y > 10);
            const goingDown = y > lastY;
            header.classList.toggle('hidden', goingDown && y > 80);
          }
          lastY = y;
        }
        window.addEventListener('scroll', onScroll, {passive:true});
        onScroll();
        // Close interactions
        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e)=>{ if(e.target === modal) closeModal(); });
        document.addEventListener('keydown', (e)=>{ if(!modal.hidden && e.key === 'Escape') closeModal(); });

        // Guests stepper
        function setGuests(v){
          const n = Math.max(1, Math.min(20, v));
          guestsHidden.value = String(n);
          guestsText.textContent = String(n);
        }
        minusBtn.addEventListener('click', ()=> setGuests(parseInt(guestsHidden.value || '1',10) - 1));
        plusBtn.addEventListener('click', ()=> setGuests(parseInt(guestsHidden.value || '1',10) + 1));

        // Toggle grooms
        function setGrooms(val){
          groomsHidden.value = val === 'yes' ? 'نعم' : 'لا';
          toggleBtns.forEach(btn=>{
            const active = btn.getAttribute('data-grooms') === val;
            btn.classList.toggle('active', active);
          });
        }
        toggleBtns.forEach(btn=>{
          btn.addEventListener('click', ()=> setGrooms(btn.getAttribute('data-grooms')));
        });
        setGrooms('no');

        // Duration custom visibility
        duration.addEventListener('change', ()=>{
          if(duration.value === 'مخصص'){
            durationCustomWrap.style.display = 'block';
            durationCustom.required = true;
            durationCustom.focus();
          }else{
            durationCustomWrap.style.display = 'none';
            durationCustom.required = false;
            durationCustom.value = '';
          }
        });

        // Booking day pills (tick box) + auto from date
        function dayFromDate(dateStr){
          try{
            const d = new Date(dateStr + 'T00:00:00');
            const names = ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
            return names[d.getDay()] || '';
          }catch(e){ return ''; }
        }

        function setDay(val){
          if(!dayHidden) return;
          dayHidden.value = val || '';
          dayRadios.forEach(r=>{
            const checked = r.value === val;
            r.checked = checked;
            const pill = r.closest('.pill');
            if(pill) pill.classList.toggle('active', checked);
          });
        }

        dayRadios.forEach(r=>{
          r.addEventListener('change', ()=> setDay(r.value));
        });

        date.addEventListener('change', ()=>{
          if(date.value){
            const dname = dayFromDate(date.value);
            setDay(dname);
          }
        });

        // init
        if(date.value){
          setDay(dayFromDate(date.value));
        }

        // Copy details
        copyBtn.addEventListener('click', async ()=>{
          if(!validateForm()) return;
          const msg = buildMessage();
          try{
            await navigator.clipboard.writeText(msg);
            showToast('✅ تم نسخ تفاصيل الحجز');
          }catch(err){
            // Fallback
            const ta = document.createElement('textarea');
            ta.value = msg;
            ta.style.position = 'fixed';
            ta.style.top = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            try{ document.execCommand('copy'); showToast('✅ تم نسخ تفاصيل الحجز'); }
            catch(e){ showToast('⚠️ لم يتم النسخ، جرّب مرة أخرى'); }
            document.body.removeChild(ta);
          }
        });

        // Submit -> WhatsApp
        form.addEventListener('submit', (e)=>{
          e.preventDefault();
          if(!validateForm()) return;
          const msg = buildMessage();
          const url = `https://wa.me/${HOTEL_WHATSAPP}?text=${encodeURIComponent(msg)}`;
          window.open(url, '_blank');
          closeModal();
          showToast('📩 تم فتح واتساب لإرسال الحجز');
        });

      })();
