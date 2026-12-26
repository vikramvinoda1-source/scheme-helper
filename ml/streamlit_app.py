"""The small Streamlit prototype named in our logbook and slides.

Run it from the project folder:
    python -m streamlit run ml/streamlit_app.py

It uses the same tree (model.json) and the same scheme facts (schemes.json) as the app.
Answers stay in this browser session only. Nothing is saved to a file.
"""

import datetime

import streamlit as st

from recommend import FEATURES, MODEL_FILE, SCHEMES_FILE, load_json, recommend

QUESTIONS = {
    "age_group": "Which age group are you in?",
    "occupation": "What work do you do?",
    "income_range": "About how much does your family earn in a year?",
    "need": "What do you need help with most?",
    "setting": "Do you live in a village or a town? (You can skip this.)",
}
# Farming can be both the work and the need, so a reason must say which one we mean.
SHORT_NAMES = {"age_group": "age", "occupation": "work", "income_range": "family income",
               "need": "need", "setting": "place"}
DISCLAIMER = ("This is a student project. It gives suggestions, not decisions. "
              "The official portal or a local officer confirms eligibility.")

data = load_json(SCHEMES_FILE)
model = load_json(MODEL_FILE)
schemes = {s["id"]: s for s in data["schemes"]}
labels = {field: {o["id"]: o["label"] for o in options} for field, options in data["answers"].items()}


def because(fields, answers):
    return ", ".join(f"{SHORT_NAMES[field]}: **{labels[field][answers[field]]}**" for field in fields)


def status_note(scheme):
    """After the review date the facts may be old, so show the more careful note."""
    status = scheme["status"]
    review = status["reviewAfter"]
    if review and datetime.date.today() > datetime.date.fromisoformat(review):
        return status["noteAfterReview"]
    return status["note"]


def show_scheme(scheme, reason):
    with st.container(border=True):
        st.subheader(scheme["name"])
        st.write(reason)
        st.write(scheme["benefit"])
        st.info(status_note(scheme))
        with st.expander("Who can get it, and documents to carry"):
            st.markdown("**Conditions**\n" + "\n".join(f"- {c['text']}" for c in scheme["conditions"]))
            st.markdown("**Who is left out**\n" + "\n".join(f"- {e['text']}" for e in scheme["exclusions"]))
            st.markdown("**Documents**\n" + "\n".join(f"- {d['text']}" for d in scheme["documents"]))
        st.link_button("Open the official website", scheme["officialLink"])
        st.caption(f"Last verified: {scheme['lastVerified']}" if scheme["verified"] else "Not yet verified")


def start_again():
    st.session_state.clear()


st.set_page_config(page_title="Scheme Helper prototype", page_icon="🌱")
st.title("Scheme Helper")
st.info(DISCLAIMER)
state = st.session_state
answers = state.setdefault("answers", {})

if not state.get("consent"):
    st.write("We ask five short questions and suggest schemes to check. We never ask for your name, "
             "phone number, address or any ID number. Your answers are not saved.")
    if st.button("I agree, start", type="primary"):
        state["consent"] = True
        st.rerun()
    st.stop()

st.button("Delete my answers", on_click=start_again)

unanswered = [field for field in FEATURES if field not in answers]
if unanswered:
    field = unanswered[0]
    st.progress((len(FEATURES) - len(unanswered)) / len(FEATURES))
    st.subheader(QUESTIONS[field])
    for option in data["answers"][field]:
        text = "Skip" if option["id"] == "unspecified" else option["label"]
        if "hint" in option:
            text += f" ({option['hint']})"
        if st.button(text, key=f"{field}-{option['id']}", width="stretch"):
            answers[field] = option["id"]
            st.rerun()
    st.stop()

result = recommend(model, data, answers)
if answers["need"] == "housing":
    st.warning("None of our four schemes helps with housing. Please ask a volunteer or your local office.")
elif not result["ai"] and result["alsoWorthChecking"]:
    st.info("The AI did not find a clear match, but the scheme rules below fit your answers. Please check them.")
elif not result["ai"]:
    st.warning("We did not find a clear match for your answers. A volunteer or your local office can help you check.")

if result["ai"]:
    st.header("Suggested for you")
    for item in result["ai"]:
        show_scheme(schemes[item["id"]], f"Suggested because you chose {because(item['because'], answers)}.")

if result["alsoWorthChecking"]:
    st.header("Also worth checking")
    st.caption("These come from the scheme rules, not from the AI.")
    for item in result["alsoWorthChecking"]:
        show_scheme(schemes[item["id"]], f"Its basic rules match your answers: {because(item['because'], answers)}.")
